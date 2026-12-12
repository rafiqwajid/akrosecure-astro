/* AkroSecure accounts — Phase 1 client script.
   No dependencies. Every failure degrades to "signed out" and never
   blocks reading: lessons are fully readable without an account.

   API base: window.__AKRO_API_BASE__ (set in BaseLayout; '' = same
   origin). In local development, point it at the separately running
   Worker origin, e.g. 'http://localhost:8787'.

   Endpoints (accounts Worker):
     GET  /api/me        -> { authenticated, user: {id,email,name},
                              progress: { <course>: [<lessonId>, ...] } }
     GET  /api/dashboard -> dashboard payload (see renderDashboard;
                              falls back to /api/me + the catalogue
                              embedded in the dashboard page)
     POST /api/progress  { course, lesson, completed }
     POST /auth/logout
     GET  /auth/google | /auth/github | /auth/linkedin
     POST /auth/email    { email, next? }
   All requests send credentials: 'include'. Mutations also send the
   header 'X-Akro-Request: 1' as a simple CSRF guard.
*/
(function () {
  'use strict';

  var API_BASE =
    (typeof window !== 'undefined' && window.__AKRO_API_BASE__) ||
    (document.documentElement && document.documentElement.dataset
      ? document.documentElement.dataset.apiBase
      : '') ||
    '';

  function apiUrl(path) {
    return API_BASE + path;
  }

  /* Only same-site absolute paths may be used as a return target:
     must start with '/' but not '//' (protocol-relative) or '/\',
     and must not contain backslashes or control characters. */
  function safeNext(value) {
    if (!value || typeof value !== 'string') return null;
    if (value.charAt(0) !== '/') return null;
    if (value.charAt(1) === '/' || value.charAt(1) === '\\') return null;
    if (value.indexOf('\\') !== -1) return null;
    for (var i = 0; i < value.length; i++) {
      var code = value.charCodeAt(i);
      if (code < 32 || code === 127) return null;
    }
    return value;
  }

  function currentNext() {
    try {
      var params = new URLSearchParams(window.location.search);
      return safeNext(params.get('next'));
    } catch (e) {
      return null;
    }
  }

  function signInUrl(next) {
    var safe = safeNext(next);
    return '/sign-in/' + (safe ? '?next=' + encodeURIComponent(safe) : '');
  }

  function providerUrl(provider, next) {
    var safe = safeNext(next);
    return (
      apiUrl('/auth/' + provider) +
      (safe ? '?next=' + encodeURIComponent(safe) : '')
    );
  }

  /* ---------- /api/me, cached for the page ---------- */
  var mePromise = null;

  function fetchMe() {
    if (mePromise) return mePromise;
    mePromise = fetch(apiUrl('/api/me'), {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    })
      .then(function (res) {
        if (!res.ok) throw new Error('me: ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || data.authenticated !== true || !data.user) {
          return { authenticated: false, user: null, progress: {} };
        }
        return {
          authenticated: true,
          user: data.user,
          progress:
            data.progress && typeof data.progress === 'object'
              ? data.progress
              : {},
        };
      })
      .catch(function () {
        return { authenticated: false, user: null, progress: {} };
      });
    return mePromise;
  }

  function isCompleted(me, course, lesson) {
    var list = me && me.progress ? me.progress[course] : null;
    return Array.isArray(list) && list.indexOf(lesson) !== -1;
  }

  /* ---------- small DOM helpers (no innerHTML with user data) ---------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function displayName(user) {
    if (!user) return '';
    var name = (user.name || '').trim();
    if (name) return name;
    return (user.email || '').trim();
  }

  function initialOf(user) {
    var label = displayName(user);
    return label ? label.charAt(0).toUpperCase() : '?';
  }

  /* ---------- sign out ---------- */
  function signOut() {
    return fetch(apiUrl('/auth/logout'), {
      method: 'POST',
      credentials: 'include',
      headers: { 'X-Akro-Request': '1', Accept: 'application/json' },
    })
      .catch(function () {
        /* Even if the request fails, leave the signed-in UI behind. */
      })
      .then(function () {
        mePromise = null;
        window.location.assign('/');
      });
  }

  function wireSignOutButtons(root) {
    var buttons = (root || document).querySelectorAll('[data-akro-signout]');
    Array.prototype.forEach.call(buttons, function (btn) {
      if (btn.dataset.akroWired) return;
      btn.dataset.akroWired = '1';
      btn.addEventListener('click', function () {
        btn.disabled = true;
        signOut();
      });
    });
  }

  /* ---------- header account area ---------- */
  function hydrateHeader(me) {
    var slot = document.querySelector('[data-akro-account]');
    if (!slot) return;
    slot.textContent = '';
    if (!me.authenticated) {
      var link = el('a', 'akro-signin-link', 'Sign in');
      var here = window.location.pathname || '/';
      link.href =
        here.indexOf('/training/') === 0
          ? signInUrl(here)
          : '/sign-in/';
      slot.appendChild(link);
      return;
    }
    var myLearning = el('a', 'akro-signin-link', 'My learning');
    myLearning.href = '/my-learning/';
    slot.appendChild(myLearning);

    var userChip = el('span', 'akro-user');
    userChip.appendChild(el('span', 'akro-initial', initialOf(me.user)));
    var nameSpan = el('span', 'akro-user-name', displayName(me.user));
    nameSpan.title = displayName(me.user);
    userChip.appendChild(nameSpan);
    slot.appendChild(userChip);

    var out = el('button', 'akro-signout-btn', 'Sign out');
    out.type = 'button';
    out.setAttribute('data-akro-signout', '');
    slot.appendChild(out);
    wireSignOutButtons(slot);
  }

  /* ---------- lesson mark-complete ---------- */
  function setCompleteUi(bar, completed, busy, message, isError) {
    var btn = bar.querySelector('[data-akro-complete-btn]');
    var label = bar.querySelector('[data-akro-complete-label]');
    var state = bar.querySelector('[data-akro-complete-state]');
    if (btn) {
      btn.setAttribute('aria-pressed', completed ? 'true' : 'false');
      btn.disabled = !!busy;
    }
    if (label) label.textContent = completed ? 'Completed' : 'Mark complete';
    if (state) {
      state.textContent = message || '';
      state.classList.toggle('err', !!isError);
    }
    var badge = document.querySelector('[data-akro-completed-badge]');
    if (badge) badge.hidden = !completed;
  }

  function hydrateLesson(me) {
    var bar = document.querySelector('[data-akro-lesson]');
    if (!bar) return;
    var signedOut = bar.querySelector('[data-akro-complete-signedout]');
    var signedIn = bar.querySelector('[data-akro-complete-signedin]');
    if (!me.authenticated) {
      if (signedOut) signedOut.hidden = false;
      if (signedIn) signedIn.hidden = true;
      return;
    }
    if (signedOut) signedOut.hidden = true;
    if (signedIn) signedIn.hidden = false;

    var course = bar.dataset.course;
    var lesson = bar.dataset.lesson;
    var completed = isCompleted(me, course, lesson);
    setCompleteUi(bar, completed, false, '');

    var btn = bar.querySelector('[data-akro-complete-btn]');
    if (!btn || btn.dataset.akroWired) return;
    btn.dataset.akroWired = '1';
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('aria-pressed') !== 'true';
      /* Optimistic update, rolled back if the save fails. */
      setCompleteUi(bar, target, true, 'Saving…');
      fetch(apiUrl('/api/progress'), {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Akro-Request': '1',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          course: course,
          lesson: lesson,
          completed: target,
        }),
      })
        .then(function (res) {
          if (!res.ok) throw new Error('progress: ' + res.status);
          setCompleteUi(
            bar,
            target,
            false,
            target ? 'Saved — nice work.' : 'Marked not complete.'
          );
          /* Keep the cached /api/me in step for other widgets. */
          fetchMe().then(function (fresh) {
            var list = fresh.progress[course] || [];
            var idx = list.indexOf(lesson);
            if (target && idx === -1) list.push(lesson);
            if (!target && idx !== -1) list.splice(idx, 1);
            fresh.progress[course] = list;
          });
        })
        .catch(function () {
          setCompleteUi(
            bar,
            !target,
            false,
            'Could not save just now — please try again.',
            true
          );
        });
    });
  }

  /* ---------- optional course-page ticks ----------
     If a course page later adds elements like
     <span data-akro-tick data-course="..." data-lesson="..."></span>,
     they are filled in here. The Phase 1 course page is untouched. */
  function hydrateTicks(me) {
    var ticks = document.querySelectorAll('[data-akro-tick]');
    Array.prototype.forEach.call(ticks, function (tick) {
      var done =
        me.authenticated &&
        isCompleted(me, tick.dataset.course, tick.dataset.lesson);
      tick.textContent = done ? '✓' : '';
      tick.classList.toggle('done', !!done);
      if (done) tick.setAttribute('aria-label', 'Completed');
    });
  }

  /* ---------- sign-in page ---------- */
  var ERROR_MESSAGES = {
    link_expired:
      'That sign-in link has expired or was already used. Request a new one below — it only takes a moment.',
    provider_unavailable:
      'That sign-in option is unavailable right now. Please try another option below.',
    signin_failed:
      'Sign-in did not complete. Please try again, or use a different option below.',
    sign_in_failed:
      'Sign-in did not complete. Please try again, or use a different option below.',
    github_email_unverified:
      'Your GitHub account does not have a verified primary email address, so we could not finish signing you in. Verify your email on GitHub, or use another option below.',
    email_unverified:
      'The email address from that sign-in is not verified, so we could not link it to an account. Please use the email sign-in link below instead.',
  };

  function hydrateSignInPage() {
    var root = document.querySelector('[data-akro-signin]');
    if (!root) return;
    var next = currentNext();

    var providers = root.querySelectorAll('[data-akro-provider]');
    Array.prototype.forEach.call(providers, function (link) {
      link.href = providerUrl(link.dataset.akroProvider, next);
    });

    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (e) {
      params = null;
    }
    var error = params ? params.get('error') : null;
    if (error) {
      var notice = root.querySelector('[data-akro-error]');
      if (notice) {
        notice.textContent =
          ERROR_MESSAGES[error] || ERROR_MESSAGES.signin_failed;
        notice.hidden = false;
      }
    }

    var form = root.querySelector('[data-akro-email-form]');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var button = form.querySelector('button[type="submit"]');
      var status = root.querySelector('[data-akro-email-status]');
      var email = input ? input.value.trim() : '';
      if (!email || (input && !input.checkValidity())) {
        if (input) input.reportValidity();
        return;
      }
      if (button) button.disabled = true;
      if (status) {
        status.textContent = 'Sending your sign-in link…';
        status.className = 'akro-complete-state';
      }
      var payload = { email: email };
      if (next) payload.next = next;
      fetch(apiUrl('/auth/email'), {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Akro-Request': '1',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })
        .then(function (res) {
          if (res.status === 429) {
            throw new Error('rate_limited');
          }
          if (!res.ok) throw new Error('send_failed');
          /* Generic wording either way: the response never reveals
             whether an account already exists for the address. */
          var sent = root.querySelector('[data-akro-email-sent]');
          if (sent) sent.hidden = false;
          form.hidden = true;
          if (status) status.textContent = '';
        })
        .catch(function (err) {
          if (button) button.disabled = false;
          if (status) {
            status.textContent =
              err && err.message === 'rate_limited'
                ? 'Too many requests — please wait a few minutes and try again.'
                : 'We could not send the link just now — please try again.';
            status.className = 'akro-complete-state err';
          }
        });
    });
  }

  /* ---------- dashboard ---------- */
  function readCatalogue() {
    var node = document.getElementById('akro-catalogue');
    if (!node) return [];
    try {
      var data = JSON.parse(node.textContent || '[]');
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  /* Normalizes either /api/dashboard or /api/me + catalogue into:
     [{ id, title, lessons: [{ id, num, title, moduleTitle, done }] }] */
  function normalizeCourses(dashboard, me, catalogue) {
    if (
      dashboard &&
      Array.isArray(dashboard.courses) &&
      dashboard.courses.length
    ) {
      return dashboard.courses.map(function (course) {
        var courseId = course.id || course.slug || '';
        /* The Worker reports counts and completed lesson IDs, not a
           lesson list; lesson titles and numbers come from the
           catalogue embedded in the page. */
        var cat = null;
        for (var i = 0; i < catalogue.length; i++) {
          if (catalogue[i].id === courseId) { cat = catalogue[i]; break; }
        }
        var completedIds = Array.isArray(course.completed)
          ? course.completed
          : [];
        var scores =
          course.quiz_scores && typeof course.quiz_scores === 'object'
            ? course.quiz_scores
            : {};
        var source =
          cat && Array.isArray(cat.lessons) && cat.lessons.length
            ? cat.lessons
            : Array.isArray(course.lessons)
              ? course.lessons
              : [];
        return {
          id: courseId,
          title: course.title || (cat && cat.title) || 'Course',
          lessons: source.map(function (lesson) {
            var lessonId = lesson.id || '';
            var score = scores[lessonId];
            return {
              id: lessonId,
              num: lesson.lesson || lesson.num || '',
              title: lesson.title || '',
              moduleTitle: lesson.moduleTitle || '',
              done:
                lesson.completed === true ||
                completedIds.indexOf(lessonId) !== -1 ||
                isCompleted(me, courseId, lessonId),
              quiz:
                score && typeof score.best_score === 'number'
                  ? score
                  : null,
            };
          }),
        };
      });
    }
    return catalogue.map(function (course) {
      return {
        id: course.id,
        title: course.title,
        lessons: (course.lessons || []).map(function (lesson) {
          return {
            id: lesson.id,
            num: lesson.num,
            title: lesson.title,
            moduleTitle: lesson.moduleTitle,
            done: isCompleted(me, course.id, lesson.id),
          };
        }),
      };
    });
  }

  function lessonHref(courseId, lessonId) {
    return '/training/' + courseId + '/' + lessonId + '/';
  }

  function renderCourseCard(course) {
    var card = el('section', 'akro-dash-card');
    card.appendChild(el('h2', '', course.title));

    var total = course.lessons.length;
    var doneCount = course.lessons.filter(function (l) {
      return l.done;
    }).length;
    var next = null;
    for (var i = 0; i < course.lessons.length; i++) {
      if (!course.lessons[i].done) {
        next = course.lessons[i];
        break;
      }
    }

    var progress = el('div', 'akro-progress');
    var meta = el('div', 'akro-progress-meta');
    var count = el('span');
    count.appendChild(el('strong', '', doneCount + ' of ' + total));
    count.appendChild(
      document.createTextNode(' lessons complete')
    );
    meta.appendChild(count);
    var pct = total ? Math.round((doneCount / total) * 100) : 0;
    meta.appendChild(el('span', '', pct + '%'));
    progress.appendChild(meta);

    var track = el('div', 'akro-progress-track');
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', String(total));
    track.setAttribute('aria-valuenow', String(doneCount));
    track.setAttribute(
      'aria-label',
      doneCount + ' of ' + total + ' lessons complete'
    );
    var fill = el('div', 'akro-progress-fill');
    fill.style.width = pct + '%';
    track.appendChild(fill);
    progress.appendChild(track);
    card.appendChild(progress);

    var actions = el('div', 'akro-dash-actions');
    if (next) {
      var cta = el(
        'a',
        'btn',
        (doneCount === 0 ? 'Start' : 'Continue') +
          ' — Lesson ' +
          next.num +
          ': ' +
          next.title
      );
      cta.href = lessonHref(course.id, next.id);
      actions.appendChild(cta);
    } else if (total > 0) {
      card.appendChild(
        el(
          'p',
          '',
          'Course complete — well done. You can revisit any lesson below whenever you like.'
        )
      );
      var back = el('a', 'btn ghost', 'Back to the course page');
      back.href = '/training/' + course.id + '/';
      actions.appendChild(back);
    }
    card.appendChild(actions);

    card.appendChild(el('h3', '', 'Lessons'));
    var list = el('ol', 'akro-lesson-list');
    course.lessons.forEach(function (lesson) {
      var item = el('li', lesson.done ? 'done' : '');
      var tick = el('span', 'akro-lesson-tick', lesson.done ? '✓' : '');
      tick.setAttribute('aria-hidden', 'true');
      item.appendChild(tick);
      var body = el('div');
      body.appendChild(el('span', 'akro-lesson-num', 'Lesson ' + lesson.num));
      var heading = el('h4');
      var link = el('a', '', lesson.title);
      link.href = lessonHref(course.id, lesson.id);
      heading.appendChild(link);
      body.appendChild(heading);
      if (lesson.moduleTitle) {
        body.appendChild(el('p', 'akro-lesson-mod', lesson.moduleTitle));
      }
      if (lesson.quiz) {
        body.appendChild(
          el(
            'p',
            'akro-lesson-mod',
            'Quiz best score: ' +
              lesson.quiz.best_score +
              ' of ' +
              lesson.quiz.total
          )
        );
      }
      item.appendChild(body);
      list.appendChild(item);
    });
    card.appendChild(list);
    return card;
  }

  function renderDashboard(me, dashboard) {
    var root = document.querySelector('[data-akro-dashboard]');
    if (!root) return;
    var loading = root.querySelector('[data-akro-dash-loading]');
    var signedOut = root.querySelector('[data-akro-dash-signedout]');
    var signedIn = root.querySelector('[data-akro-dash-signedin]');
    if (loading) loading.hidden = true;

    if (!me.authenticated) {
      if (signedOut) signedOut.hidden = false;
      if (signedIn) signedIn.hidden = true;
      return;
    }
    if (signedOut) signedOut.hidden = true;
    if (signedIn) signedIn.hidden = false;

    var greeting = signedIn.querySelector('[data-akro-greeting]');
    if (greeting) {
      greeting.textContent = 'Welcome back, ' + displayName(me.user);
    }
    var accountLine = signedIn.querySelector('[data-akro-account-line]');
    if (accountLine && me.user.email) {
      accountLine.textContent = 'Signed in as ' + me.user.email + '.';
    }

    var coursesHost = signedIn.querySelector('[data-akro-courses]');
    if (coursesHost) {
      coursesHost.textContent = '';
      var courses = normalizeCourses(dashboard, me, readCatalogue());
      if (!courses.length) {
        coursesHost.appendChild(
          el('p', '', 'Your courses will appear here once you start learning.')
        );
      }
      courses.forEach(function (course) {
        coursesHost.appendChild(renderCourseCard(course));
      });
    }
    wireSignOutButtons(signedIn);
  }

  function hydrateDashboard() {
    var root = document.querySelector('[data-akro-dashboard]');
    if (!root) return;
    fetchMe().then(function (me) {
      if (!me.authenticated) {
        renderDashboard(me, null);
        return;
      }
      fetch(apiUrl('/api/dashboard'), {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      })
        .then(function (res) {
          if (!res.ok) throw new Error('dashboard: ' + res.status);
          return res.json();
        })
        .then(function (dashboard) {
          renderDashboard(me, dashboard);
        })
        .catch(function () {
          /* /api/me progress + the embedded catalogue is enough. */
          renderDashboard(me, null);
        });
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    hydrateSignInPage();
    hydrateDashboard();
    fetchMe().then(function (me) {
      hydrateHeader(me);
      hydrateLesson(me);
      hydrateTicks(me);
      wireSignOutButtons(document);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
