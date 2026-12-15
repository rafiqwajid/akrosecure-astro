/* AkroSecure accounts — Phase 1 + Phase 2 certificates client script.
   Applied course update 2026-12-15: module quiz scores display.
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
     POST /api/certificates/issue { course, name }
     GET  /api/certificates/mine
     POST /api/certificates/visibility { credential_id, visibility }
     POST /api/certificates/withdraw { credential_id }
     POST /api/account/sign-out-everywhere
     POST /api/account/delete { confirm: 'DELETE' }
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

  function ensureLessonBar() {
    var bar = document.querySelector('[data-akro-lesson]');
    if (bar) return bar;
    var m = window.location.pathname.match(/^\/training\/([^/]+)\/([^/]+)\/?$/);
    if (!m) return null;
    bar = el('div', 'akro-complete-bar');
    bar.setAttribute('data-akro-lesson', '');
    bar.dataset.course = m[1];
    bar.dataset.lesson = m[2];
    var out = el('p', 'akro-complete-signedout');
    out.setAttribute('data-akro-complete-signedout', '');
    out.appendChild(document.createTextNode('Finished this lesson? '));
    var link = el('a', '', 'Sign in to track your progress');
    link.href = '/sign-in/?next=' + encodeURIComponent(window.location.pathname);
    out.appendChild(link);
    out.appendChild(document.createTextNode(' \u2014 the lesson stays free either way.'));
    var inn = el('div', 'akro-complete-signedin');
    inn.setAttribute('data-akro-complete-signedin', '');
    inn.hidden = true;
    var btn = el('button', 'btn ghost akro-complete-btn');
    btn.type = 'button';
    btn.setAttribute('data-akro-complete-btn', '');
    btn.setAttribute('aria-pressed', 'false');
    var tick = el('span', 'akro-complete-tick', '\u2713');
    tick.setAttribute('aria-hidden', 'true');
    var label = el('span', '', 'Mark complete');
    label.setAttribute('data-akro-complete-label', '');
    btn.appendChild(tick);
    btn.appendChild(label);
    var state = el('span', 'akro-complete-state');
    state.setAttribute('data-akro-complete-state', '');
    state.setAttribute('role', 'status');
    inn.appendChild(btn);
    inn.appendChild(state);
    bar.appendChild(out);
    bar.appendChild(inn);
    var nav = document.querySelector('.lesson-nav');
    if (nav && nav.parentNode) nav.parentNode.insertBefore(bar, nav);
    else document.body.appendChild(bar);
    return bar;
  }

  function hydrateLesson(me) {
    var bar = ensureLessonBar();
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
            var score =
              scores[lessonId] ||
              (lesson.quizId ? scores[lesson.quizId] : undefined);
            return {
              id: lessonId,
              num: lesson.lesson || lesson.num || '',
              title: lesson.title || '',
              moduleTitle: lesson.moduleTitle || '',
              done:
                lesson.completed === true ||
                completedIds.indexOf(lessonId) !== -1 ||
                isCompleted(me, courseId, lessonId),
              quizId: lesson.quizId || null,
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
            (lesson.quizId ? 'Module quiz best score: ' : 'Quiz best score: ') +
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

  /* ---------- Phase 2: certificates ---------- */
  function postJson(path, payload) {
    return fetch(apiUrl(path), {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', 'X-Akro-Request': '1' },
      body: JSON.stringify(payload || {}),
    }).then(function (res) {
      return res.json().then(function (data) {
        if (!res.ok || !data.ok) {
          throw new Error(
            (data && data.message) || 'Something went wrong. Please try again.'
          );
        }
        return data;
      });
    });
  }

  function fetchMyCertificates() {
    return fetch(apiUrl('/api/certificates/mine'), {
      credentials: 'include',
      headers: { Accept: 'application/json' },
    })
      .then(function (res) {
        if (!res.ok) throw new Error('certificates: ' + res.status);
        return res.json();
      })
      .then(function (data) {
        return data && Array.isArray(data.certificates) ? data.certificates : [];
      })
      .catch(function () {
        return [];
      });
  }

  function formatCertDate(epochSeconds) {
    try {
      return new Date(epochSeconds * 1000).toLocaleDateString('en-CA', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      });
    } catch (e) {
      return '';
    }
  }

  function ridgeLogoSvg(innerFill) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 56 48');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML =
      '<path d="M24 40 L36 15 L48 40 Z" fill="none" stroke="#0d7a6f" stroke-width="3" stroke-linejoin="round" opacity="0.75"/>' +
      '<path d="M6 40 L24 8 L42 40 Z" fill="#0c2a44"/>' +
      '<path d="M16.5 40 L24 26 L31.5 40 Z" fill="' + innerFill + '"/>' +
      '<circle cx="24" cy="19" r="2.6" fill="#b7791f"/>';
    return svg;
  }

  /* The chosen design: landscape navy university classic.
     No lesson counts, hours, exercises, "free" or "introductory" wording. */
  function buildCertificateElement(cert) {
    var wrap = el('div', 'akro-cert-wrap');
    var certEl = el('div', 'akro-cert');
    var inner = el('div', 'akro-cert-inner');

    var head = el('div', 'akro-cert-head');
    var logo = ridgeLogoSvg('#fffdf7');
    logo.setAttribute('class', 'akro-cert-logo');
    head.appendChild(logo);
    var brand = el('div', 'akro-cert-brand');
    brand.appendChild(el('div', 'akro-cert-brand-name', 'AkroSecure'));
    brand.appendChild(el('div', 'akro-cert-brand-sub', 'TRAINING INSTITUTE'));
    head.appendChild(brand);
    inner.appendChild(head);
    inner.appendChild(el('div', 'akro-cert-rule'));
    inner.appendChild(el('div', 'akro-cert-kicker', 'CERTIFICATE OF COMPLETION'));
    inner.appendChild(el('div', 'akro-cert-italic', 'This is to certify that'));
    var nameEl = el(
      'div',
      'akro-cert-name' +
        (cert.name_on_certificate.length > 28 ? ' akro-cert-long' : ''),
      cert.name_on_certificate
    );
    inner.appendChild(nameEl);
    inner.appendChild(
      el('div', 'akro-cert-italic', 'has successfully completed the course')
    );
    var courseEl = el(
      'div',
      'akro-cert-course' +
        (cert.course_title.length > 34 ? ' akro-cert-long' : ''),
      cert.course_title
    );
    inner.appendChild(courseEl);

    var foot = el('div', 'akro-cert-foot');
    var dateBox = el('div', 'akro-cert-foot-box');
    dateBox.appendChild(el('div', 'akro-cert-foot-value', formatCertDate(cert.issued_at)));
    dateBox.appendChild(el('div', 'akro-cert-foot-label', 'DATE ISSUED'));
    foot.appendChild(dateBox);

    var seal = el('div', 'akro-cert-seal');
    var sealLogo = ridgeLogoSvg('#fdf6e3');
    sealLogo.setAttribute('class', 'akro-cert-seal-logo');
    seal.appendChild(sealLogo);
    foot.appendChild(seal);

    var issuerBox = el('div', 'akro-cert-foot-box akro-cert-foot-right');
    issuerBox.appendChild(el('div', 'akro-cert-signature', 'AkroSecure Training'));
    issuerBox.appendChild(el('div', 'akro-cert-foot-label', 'ISSUED BY'));
    foot.appendChild(issuerBox);
    inner.appendChild(foot);

    inner.appendChild(
      el(
        'div',
        'akro-cert-verify',
        'Credential ID ' +
          cert.credential_id +
          ' \u00B7 Verify at akrosecure.com/certificates'
      )
    );
    certEl.appendChild(inner);
    wrap.appendChild(certEl);
    return wrap;
  }

  function printCertificate(cert) {
    var root = el('div', 'akro-print-root');
    root.appendChild(buildCertificateElement(cert));
    document.body.appendChild(root);
    document.body.classList.add('akro-printing-cert');
    function cleanup() {
      document.body.classList.remove('akro-printing-cert');
      if (root.parentNode) root.parentNode.removeChild(root);
      window.removeEventListener('afterprint', cleanup);
    }
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1000);
  }

  function linkedInAddUrl(cert) {
    var issued = new Date(cert.issued_at * 1000);
    var params = new URLSearchParams({
      startTask: 'CERTIFICATION_NAME',
      name: cert.course_title + ' — Certificate of Completion',
      organizationName: 'AkroSecure',
      issueYear: String(issued.getUTCFullYear()),
      issueMonth: String(issued.getUTCMonth() + 1),
      certUrl: cert.verify_url,
      certId: cert.credential_id,
    });
    return 'https://www.linkedin.com/profile/add?' + params.toString();
  }

  function linkedInShareUrl(cert) {
    return (
      'https://www.linkedin.com/sharing/share-offsite/?url=' +
      encodeURIComponent(cert.verify_url)
    );
  }

  function certButton(label, className) {
    var btn = el('button', className || 'btn ghost', label);
    btn.type = 'button';
    return btn;
  }

  function renderCertificateCard(cert, course, refresh) {
    var card = el('div', 'akro-dash-card akro-cert-card');
    var withdrawn = cert.withdrawn_at != null;
    card.appendChild(
      el('h3', '', cert.course_title + (withdrawn ? ' (withdrawn)' : ''))
    );
    if (withdrawn) {
      card.appendChild(
        el(
          'p',
          '',
          'This certificate was withdrawn. Its verification page no longer shows your name. ' +
            'You can get a new certificate below while the course is complete.'
        )
      );
      return card;
    }
    card.appendChild(buildCertificateElement(cert));
    var status = el(
      'p',
      'akro-cert-status',
      cert.visibility === 'public'
        ? 'Public: anyone with the verification link can see your name, the course and the issue date.'
        : 'Private: the verification link does not show your name. Make it public when you want to share it.'
    );
    card.appendChild(status);
    if (course && course.lessons.some(function (l) { return !l.done; })) {
      card.appendChild(
        el(
          'p',
          'akro-cert-status',
          'Certificate issued ' +
            formatCertDate(cert.issued_at) +
            '. A lesson in this course is currently marked incomplete; the certificate records your completion on the issue date and stays valid unless you withdraw it.'
        )
      );
    }
    var actions = el('div', 'akro-dash-actions');
    var downloadBtn = certButton('Download / print (PDF)', 'btn');
    downloadBtn.addEventListener('click', function () {
      printCertificate(cert);
    });
    actions.appendChild(downloadBtn);

    var toggleBtn = certButton(
      cert.visibility === 'public' ? 'Make private' : 'Make public'
    );
    toggleBtn.addEventListener('click', function () {
      toggleBtn.disabled = true;
      postJson('/api/certificates/visibility', {
        credential_id: cert.credential_id,
        visibility: cert.visibility === 'public' ? 'private' : 'public',
      })
        .then(refresh)
        .catch(function (err) {
          toggleBtn.disabled = false;
          status.textContent = err.message;
        });
    });
    actions.appendChild(toggleBtn);

    var copyBtn = certButton('Copy verification link');
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cert.verify_url).then(function () {
          copyBtn.textContent = 'Link copied';
        });
      } else {
        window.prompt('Copy your verification link:', cert.verify_url);
      }
    });
    actions.appendChild(copyBtn);

    var addLink = el('a', 'btn ghost', 'Add to LinkedIn profile');
    addLink.href = linkedInAddUrl(cert);
    addLink.target = '_blank';
    addLink.rel = 'noopener';
    actions.appendChild(addLink);

    var shareLink = el('a', 'btn ghost', 'Share on LinkedIn');
    shareLink.href = linkedInShareUrl(cert);
    shareLink.target = '_blank';
    shareLink.rel = 'noopener';
    actions.appendChild(shareLink);

    var withdrawBtn = certButton('Withdraw certificate');
    withdrawBtn.addEventListener('click', function () {
      if (
        !window.confirm(
          'Withdraw this certificate? Its verification page will stop showing your name. This cannot be undone, but you can get a new certificate while the course is complete.'
        )
      ) {
        return;
      }
      withdrawBtn.disabled = true;
      postJson('/api/certificates/withdraw', {
        credential_id: cert.credential_id,
      })
        .then(refresh)
        .catch(function (err) {
          withdrawBtn.disabled = false;
          status.textContent = err.message;
        });
    });
    actions.appendChild(withdrawBtn);
    card.appendChild(actions);
    if (cert.visibility !== 'public') {
      card.appendChild(
        el(
          'p',
          'akro-cert-status',
          'Tip: make the certificate public before sharing it on LinkedIn, so people who open the link can verify it.'
        )
      );
    }
    return card;
  }

  function renderGetCertificate(course, me, refresh) {
    var card = el('div', 'akro-dash-card akro-cert-card');
    card.appendChild(el('h3', '', 'Your certificate is ready'));
    card.appendChild(
      el(
        'p',
        '',
        'You have completed every lesson of ' +
          course.title +
          '. Confirm the name to print on your certificate:'
      )
    );
    var label = el('label', 'akro-cert-name-label', 'Name on certificate');
    var input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 80;
    input.className = 'akro-cert-name-input';
    input.value = (me.user && me.user.name) || '';
    label.appendChild(input);
    card.appendChild(label);
    var status = el('p', 'akro-cert-status', '');
    var btn = certButton('Get my certificate', 'btn');
    btn.addEventListener('click', function () {
      btn.disabled = true;
      status.textContent = 'Issuing your certificate\u2026';
      postJson('/api/certificates/issue', {
        course: course.id,
        name: input.value,
      })
        .then(refresh)
        .catch(function (err) {
          btn.disabled = false;
          status.textContent = err.message;
        });
    });
    var actions = el('div', 'akro-dash-actions');
    actions.appendChild(btn);
    card.appendChild(actions);
    card.appendChild(status);
    card.appendChild(
      el(
        'p',
        'akro-cert-status',
        'Your certificate starts private. You choose if and when to make its verification page public.'
      )
    );
    return card;
  }

  function renderCertificatesSection(me, courses) {
    var host = document.querySelector('[data-akro-certificates]');
    if (!host) return;
    function refresh() {
      renderCertificatesSection(me, courses);
    }
    fetchMyCertificates().then(function (certificates) {
      host.textContent = '';
      var heading = el('h2', 'akro-cert-heading', 'Certificates');
      host.appendChild(heading);
      var liveByCourse = {};
      certificates.forEach(function (cert) {
        if (cert.withdrawn_at == null) liveByCourse[cert.course_slug] = cert;
      });
      var shown = false;
      (courses || []).forEach(function (course) {
        var cert = liveByCourse[course.id];
        var complete =
          course.lessons.length > 0 &&
          course.lessons.every(function (l) { return l.done; });
        if (cert) {
          host.appendChild(renderCertificateCard(cert, course, refresh));
          shown = true;
        } else if (complete) {
          host.appendChild(renderGetCertificate(course, me, refresh));
          shown = true;
        }
      });
      certificates
        .filter(function (cert) { return cert.withdrawn_at != null; })
        .forEach(function (cert) {
          host.appendChild(renderCertificateCard(cert, null, refresh));
          shown = true;
        });
      if (!shown) {
        host.appendChild(
          el(
            'p',
            '',
            'Complete every lesson of a course and your verifiable certificate of completion will be available here.'
          )
        );
      }
    });
  }

  function wireAccountActions(me) {
    var root = document.querySelector('[data-akro-account-actions]');
    if (!root || root.dataset.akroWired) return;
    root.dataset.akroWired = '1';
    var status = root.querySelector('[data-akro-account-status]');
    function say(message) {
      if (status) status.textContent = message;
    }
    var everywhereBtn = root.querySelector('[data-akro-signout-everywhere]');
    if (everywhereBtn) {
      everywhereBtn.addEventListener('click', function () {
        if (!window.confirm('Sign out on every device, including this one?')) return;
        everywhereBtn.disabled = true;
        postJson('/api/account/sign-out-everywhere', {})
          .then(function () {
            window.location.href = '/sign-in/';
          })
          .catch(function (err) {
            everywhereBtn.disabled = false;
            say(err.message);
          });
      });
    }
    var deleteInput = root.querySelector('[data-akro-delete-confirm]');
    var deleteBtn = root.querySelector('[data-akro-delete-account]');
    if (deleteBtn && deleteInput) {
      deleteBtn.addEventListener('click', function () {
        if (deleteInput.value !== 'DELETE') {
          say('Type DELETE in the box to confirm.');
          return;
        }
        if (
          !window.confirm(
            'Delete your account permanently? Your progress, quiz scores and certificates will be removed and certificate links will stop showing your name. This cannot be undone.'
          )
        ) {
          return;
        }
        deleteBtn.disabled = true;
        postJson('/api/account/delete', { confirm: 'DELETE' })
          .then(function () {
            window.location.href = '/training/?account=deleted';
          })
          .catch(function (err) {
            deleteBtn.disabled = false;
            say(err.message);
          });
      });
    }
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

    var courses = normalizeCourses(dashboard, me, readCatalogue());
    var coursesHost = signedIn.querySelector('[data-akro-courses]');
    if (coursesHost) {
      coursesHost.textContent = '';
      if (!courses.length) {
        coursesHost.appendChild(
          el('p', '', 'Your courses will appear here once you start learning.')
        );
      }
      courses.forEach(function (course) {
        coursesHost.appendChild(renderCourseCard(course));
      });
    }
    renderCertificatesSection(me, courses);
    wireAccountActions(me);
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
