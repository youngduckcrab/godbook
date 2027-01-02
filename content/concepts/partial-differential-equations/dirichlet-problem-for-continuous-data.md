---
title: 연속인 자료의 디리클레 문제
title_en: The Dirichlet Problem with Continuous Data
aliases: [정칙인 영역의 디리클레 문제, 디리클레 문제가 풀리는 영역, 일반 영역의 그린 함수, solvability of the Dirichlet problem, regular domain, Perron existence theorem]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "31B20", "35J08"]
level: grad
summary: "유계 열린집합에서 모든 연속인 경계값의 디리클레 문제가 풀리는 것은 정확히 경계의 모든 점이 정칙일 때이다. 그런 영역에서는 유계이고 국소적으로 횔더 연속인 자료의 푸아송 방정식도 풀리고 해가 하나이며, 그린 함수를 정의해 해를 적분으로 적을 수 있다. 이렇게 얻은 해는 에너지가 무한대일 수 있어서 변분법의 해와 다른 범위를 맡는다."
requires: [open-set-in-metric-space, interior-and-closure, boundary, regular-boundary-point, perron-method, hoelder-continuous-data-for-the-poisson-equation, vector-fields-and-forms, fundamental-solution-of-the-laplacian, integral-on-an-open-set, newtonian-potential-of-bounded-data, green-function-of-a-bounded-domain, subharmonic-function, poisson-kernel-of-a-ball, classical-and-weak-solutions, weak-solution-of-the-dirichlet-problem, mollification-in-l2, weak-derivatives-of-classical-functions, boundary-trace-on-circles, boundary-values-of-finite-energy, exterior-cone-condition]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Perron's Method 절의 존재 정리(label PerronExistTh), laplace.tex:4237–4255; 그린 함수의 존재(label laplace_GreenExist), laplace.tex:1261–1305"
    checked: original
    note: "존재 정리는 경계의 모든 점에 장벽이 있는 유계 열린집합에서 연속인 경계값마다 조화인 해가 하나 있다는 것이고, (1)의 한 방향에 해당한다. 그린 함수의 존재도 출처는 이 정리에서 끌어낸다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절의 Remark 1.11, p.13; Lemma 1.14, pp.15–16"
    checked: original
    note: "Lemma 1.14 는 유계인 f 와 g 에 대하여 약한 해의 크기를 f 와 g 의 크기로 누르며, (3)의 크기의 어림과 같은 꼴이다. Remark 1.11 은 어떤 경계값이 에너지가 유한한 함수의 경계 자취인지 묻고, 아주 불규칙한 경계값은 그렇지 않을 수 있다고 적는다. (5)가 그런 연속함수의 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]], $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다. 정칙인 경계점은 [[regular-boundary-point|장벽과 정칙인 경계점]], 페론 해 $\operatorname{Per} g$와 고전적 해는 [[perron-method|페론의 방법]], 국소적으로 횔더 연속은 [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], $\int_\Omega$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다.

1. (**풀리는 영역**) 다음 둘은 서로 같다.
   - (가) 연속함수 $g : \partial\Omega \to \mathbb{R}$마다, $\overline{\Omega}$에서 연속이고 $\Omega$에서 조화이며 $\partial\Omega$에서 $g$와 같은 함수가 있다.
   - (나) $\partial\Omega$의 모든 점이 $\Omega$의 정칙인 경계점이다.
2. (**푸아송 방정식**) $\partial\Omega$의 모든 점이 정칙이라 하자. $f : \Omega \to \mathbb{R}$가 유계이고 국소적으로 횔더 연속이며 $g : \partial\Omega \to \mathbb{R}$가 연속이면, $\overline{\Omega}$에서 연속이고 $\Omega$에서 두 번 연속미분가능하며
   $$
   \begin{aligned}
   \operatorname{lap} u(x) &= f(x) & &(x \in \Omega), \\
   u(x) &= g(x) & &(x \in \partial\Omega)
   \end{aligned}
   $$
   인 함수 $u : \overline{\Omega} \to \mathbb{R}$가 정확히 하나 있다. $\Omega$에서
   $$
   u = \operatorname{New} f + \operatorname{Per}(g - \operatorname{New} f|_{\partial\Omega})
   $$
   이고 $\operatorname{New} f$는 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]이다. $f$가 $\Omega$에서 매끄러우면 $u$도 $\Omega$에서 매끄럽다.
3. (크기와 유일성) 정칙이라는 가정은 필요 없다. $u : \overline{\Omega} \to \mathbb{R}$가 연속이고 $\Omega$에서 두 번 연속미분가능하며 $|\operatorname{lap} u| \le M$이고 $\Omega \subseteq C(p, \rho)$이면 $\overline{\Omega}$의 모든 $x$에서
   $$
   \begin{aligned}
   |u(x)| &\le \max_{\partial\Omega}|u| \\
   &\quad + \frac{M}{2n}\bigl(\rho^2 - \lVert x - p \rVert^2\bigr)
   \end{aligned}
   $$
   이다. 따라서 $\Omega$에서 라플라시안이 같고 $\partial\Omega$에서 값이 같은 두 함수는 같다.
4. (**그린 함수**) $\partial\Omega$의 모든 점이 정칙이라 하자. $y \in \Omega$마다 $\overline{\Omega}$에서 연속이고 $\Omega$에서 조화이며 $\partial\Omega$의 점 $x$에서 $w_y(x) = \mathfrak{v}(x - y)$인 $w_y$가 정확히 하나 있고, $x \in \overline{\Omega}$, $x \ne y$에서
   $$
   \mathfrak{G}_\Omega(x, y) = \mathfrak{v}(x - y) - w_y(x)
   $$
   로 둔다. 경계의 모든 점에서 바깥 공 조건을 만족하는 영역에서는 이것이 [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]이므로, 같은 이름과 기호를 쓴다.
   - (i) $x, y \in \Omega$, $x \ne y$이면 $\mathfrak{G}_\Omega(x, y) \le 0$이고 $\mathfrak{G}_\Omega(x, y) = \mathfrak{G}_\Omega(y, x)$이다.
   - (ii) $f$가 (2)와 같고 $u_f$가 경계값이 $0$인 (2)의 해이면, 모든 $x \in \Omega$에서 $\mathfrak{G}_\Omega(x, y)f(y)$는 $y$의 함수로서 $\Omega - \{x\}$에서 절대적분가능하고
     $$
     \begin{aligned}
     &u_f(x) \\
     &= \int_{\Omega - \{x\}} \mathfrak{G}_\Omega(x, y)f(y)\,dy
     \end{aligned}
     $$
     이다.
5. (**에너지가 무한대인 해**) $n = 2$, $\Omega = B(0, 1)$이고
   $$
   g(\cos\theta, \sin\theta) = \sum_{k=1}^{\infty}2^{-k}\cos(4^k\theta)
   $$
   라 하자. $g$는 연속이고, 경계값이 $g$인 고전적 해 $u$가 정확히 하나 있다. 그러나
   $$
   \int_\Omega \lVert \operatorname{grad} u \rVert^2 = \infty
   $$
   이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be nonempty, bounded and open.

1. (Solvable domains) The following are equivalent: (a) for every continuous $g$ on $\partial\Omega$ there is a function continuous on $\overline{\Omega}$, harmonic in $\Omega$ and equal to $g$ on $\partial\Omega$; (b) every point of $\partial\Omega$ is regular.
2. (Poisson equation) Let all boundary points be regular, $f : \Omega \to \mathbb{R}$ bounded and locally Hölder continuous, $g$ continuous on $\partial\Omega$. There is exactly one $u \in C(\overline{\Omega}) \cap C^2(\Omega)$ with $\operatorname{lap} u = f$ in $\Omega$ and $u = g$ on $\partial\Omega$. In $\Omega$, $u = \operatorname{New} f + \operatorname{Per}(g - \operatorname{New} f)$. If $f$ is smooth in $\Omega$, so is $u$.
3. (Size and uniqueness, without regularity) If $u \in C(\overline{\Omega}) \cap C^2(\Omega)$, $|\operatorname{lap} u| \le M$ and $\Omega \subseteq C(p, \rho)$, then $|u(x)| \le \max_{\partial\Omega}|u| + \frac{M}{2n}(\rho^2 - \lVert x - p \rVert^2)$ on $\overline{\Omega}$. Hence two such functions with equal Laplacians and equal boundary values coincide.
4. (Green's function) Let all boundary points be regular. For $y \in \Omega$ let $w_y$ be the unique function continuous on $\overline{\Omega}$, harmonic in $\Omega$, with $w_y(x) = \mathfrak{v}(x - y)$ on $\partial\Omega$, and put $\mathfrak{G}_\Omega(x, y) = \mathfrak{v}(x - y) - w_y(x)$. Under the exterior ball condition this is the Green's function defined earlier.
   - (i) $\mathfrak{G}_\Omega(x, y) \le 0$ and $\mathfrak{G}_\Omega(x, y) = \mathfrak{G}_\Omega(y, x)$ for $x \ne y$ in $\Omega$.
   - (ii) If $f$ is as in (2) and $u_f$ is the solution with zero boundary values, then $u_f(x) = \int_{\Omega - \{x\}} \mathfrak{G}_\Omega(x, y)f(y)\,dy$, the integrand being absolutely integrable.
5. (A solution of infinite energy) Let $n = 2$, $\Omega = B(0, 1)$ and $g(\cos\theta, \sin\theta) = \sum_{k \ge 1}2^{-k}\cos(4^k\theta)$. Then $g$ is continuous and there is exactly one classical solution $u$, but $\int_\Omega \lVert \operatorname{grad} u \rVert^2 = \infty$.
:::

## 직관

앞에서 따로 얻은 것을 한데 모으는 정리입니다. 페론의 방법은 조화함수를 주고, 장벽은 경계값을 맞춰 줍니다. 푸아송 방정식은 뉴턴 퍼텐셜로 방정식부터 맞춘 뒤, 경계에서 어긋난 만큼을 조화함수로 고치면 됩니다. 자료를 둘로 나누어 처리할 수 있는 것은 방정식이 선형이기 때문입니다.

(1)이 말하는 것은 영역이 좋은지 나쁜지가 경계점마다 갈린다는 것입니다. 나쁜 점이 하나라도 있으면 풀리지 않는 연속인 경계값이 있습니다. 그렇다고 그 영역에서 아무것도 풀리지 않는 것은 아닙니다. 상수 경계값은 언제나 풀립니다.

(5)는 이 방법과 에너지를 줄이는 방법이 같은 것이 아님을 보여 줍니다. 경계값이 아주 빠르게 진동하면 연속이라도 안으로 이어 붙일 때 기울기가 너무 커집니다. 그런 해는 에너지가 유한한 함수들 가운데서 찾아서는 나오지 않습니다.

## 증명

:::idea
(1)과 (2)는 페론 해의 성질과 뉴턴 퍼텐셜을 합친 것입니다. (3)은 $\pm u$에 이차식을 더해 버금조화로 만듭니다. (4)는 경계값이 $0$인 해들이 약한 해라서 자료와 해를 맞바꾸어 적분할 수 있다는 것을 쓰고, 한쪽 자료를 점 $x$에 모읍니다.
:::

:::hint
(3)에서 $u(x) + \frac{M}{2n}\lVert x - p \rVert^2$의 라플라시안의 부호는 무엇인가요?
:::

:::hint
자료 $h$가 점 $x$의 작은 공에서만 $0$이 아니고 적분이 $1$인 방사형 함수이면, $\operatorname{New} h$는 $\partial\Omega$에서 $\mathfrak{v}(\cdot - x)$와 같습니다. 그러면 $u_h$는 어떤 꼴인가요?
:::

:::proof
**(1).** (나)이면 모든 $p \in \partial\Omega$에서 $\operatorname{Per} g(x) \to g(p)$이므로 [[perron-method|페론의 방법]]의 (2)에 의해 (가)이다. (가)이면 같은 (2)에 의해 모든 연속함수 $g$와 모든 $p$에서 $\operatorname{Per} g(x) \to g(p)$이고, 이것이 (나)이다.

**(3).** $q(x) = \frac{M}{2n}\lVert x - p \rVert^2$이라 하면 $\operatorname{lap} q = M$이므로 $\operatorname{lap}(\pm u + q) \ge 0$이다. $\pm u + q$는 [[subharmonic-function|버금조화함수]]의 (5)에 의해 $\Omega$에서 버금조화이고 $\partial\Omega$에서 $\max_{\partial\Omega}|u| + \frac{M\rho^2}{2n}$ 이하이므로, 그 (1)의 (i)에 의해 $\overline{\Omega}$에서도 그렇다. $q$를 옮기면 부등식이다. 둘째 문장은 두 함수의 차에 $M = 0$으로 쓴 것이다.

**(2).** $f$는 연속이고 유계이므로 [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 (4)에 의해 $\operatorname{New} f$는 $\mathbb{R}^n$에서 연속이고 $\Omega$에서 두 번 연속미분가능하며 $\operatorname{lap}\operatorname{New} f = f$이다. $g - \operatorname{New} f$는 $\partial\Omega$에서 연속이므로 (1)에 의해 그것을 경계값으로 하는 고전적 해 $v$가 있고 $\Omega$에서 $v = \operatorname{Per}(g - \operatorname{New} f|_{\partial\Omega})$이다. $u = \operatorname{New} f + v$가 구하는 함수이고, (3)에 의해 하나뿐이다. $f$가 매끄러우면 $\operatorname{New} f$는 유계인 자료의 뉴턴 퍼텐셜의 (4)에 의해 $\Omega$에서 매끄럽고, 조화함수 $v$는 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (2)에 의해 매끄럽다.

**(4)의 준비.** $w_y$가 있는 것은 (1), 하나뿐인 것은 (3)이다. 바깥 공 조건을 만족하면 앞의 정의와 같은 조건이므로 같은 함수이다.

부호를 보자. $n = 1$이면 $x$의 함수 $\mathfrak{v}(x - y) = \frac{1}{2}\lVert x - y \rVert$는 버금조화이므로 $\mathfrak{v}(\cdot - y) - w_y$는 $\Omega$에서 버금조화이고 $\partial\Omega$에서 $0$이라 $0$ 이하이다. $n \ge 2$이면 $\mathfrak{G}_\Omega(\cdot, y)$는 유계 열린집합 $\Omega - \{y\}$에서 조화이고, $\partial\Omega$의 점으로 갈 때 $0$으로, $y$로 갈 때 $-\infty$로 간다. 버금조화함수의 (1)의 (ii)에 의해 $0$ 이하이다.

**(4)의 (ii)의 준비: 자료와 해의 맞바꾸기.** $f$와 $h$가 (2)의 $f$의 조건을 만족하고 $u_f$, $u_h$가 경계값이 $0$인 해라 하자. $f$, $h$는 유계인 연속함수이므로 제곱적분가능하다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega u_f$와 $J_\Omega u_h$는 자료가 $-f$, $-h$인 $-\operatorname{lap} u = \cdot$의 디리클레 문제의 약한 해이고, 여기에는 경계에 관한 가정이 없다. [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (4)에 의해 자료를 약한 해로 보내는 작용소는 자기수반이므로
$$
\int_\Omega u_fh = \int_\Omega fu_h \qquad (\mathrm{S})
$$
이다.

**한쪽 자료를 점에 모으기.** $x \in \Omega$라 하고 $C(x, \varepsilon) \subseteq \Omega$인 $\varepsilon > 0$마다 $h(z) = \varrho_\varepsilon(z - x)$로 두자. $\varrho_\varepsilon$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 매끄러운 핵이다. $\lVert z - x \rVert \ge \varepsilon$이면 라플라시안의 기본해의 (5)의 (iii)에 의해 $\operatorname{New} h(z) = \mathfrak{v}(z - x)$이고, 특히 $\partial\Omega$에서 그렇다. 그래서 (2)의 식에 의해 $\Omega$에서
$$
u_h = \operatorname{New} h - w_x \qquad (\mathrm{H})
$$
이다. $0 < \lVert z - x \rVert < \varepsilon$이면 같은 (iii)에 의해 $\operatorname{New} h(z)$는 $\mathfrak{v}(z - x)$와 $\mathfrak{v}(\varepsilon e_1)$ 사이에 있으므로 $|\operatorname{New} h(z) - \mathfrak{v}(z - x)| \le |\mathfrak{v}(z - x)| + |\mathfrak{v}(\varepsilon e_1)|$이다.

$|f| \le M$이라 하자. $\mathfrak{v}(\cdot - x)$는 유계인 집합에서 절대적분가능하고(라플라시안의 기본해의 (4)) $w_x$는 유계이므로 $f(z)\mathfrak{G}_\Omega(z, x)$는 $\Omega - \{x\}$에서 절대적분가능하다. (S)의 오른쪽과 이것의 적분의 차는
$$
M\Bigl(\int_{B(0, \varepsilon) - \{0\}}|\mathfrak{v}| + \kappa_n\varepsilon^n|\mathfrak{v}(\varepsilon e_1)|\Bigr)
$$
이하이고 $\varepsilon \to 0$일 때 $0$으로 간다. (S)의 왼쪽은 $\int_\Omega \varrho_\varepsilon(z - x)u_f(z)\,dz$이고, $u_f$가 $x$에서 연속이므로 $u_f(x)$로 간다. 따라서
$$
u_f(x) = \int_{\Omega - \{x\}} f\,\mathfrak{G}_\Omega(\cdot, x) \qquad (\mathrm{R})
$$
이다.

**(4)의 (i)과 (ii).** $y \in \Omega$, $y \ne x$라 하고 $C(y, \delta) \subseteq \Omega$, $\delta < \lVert x - y \rVert$인 $\delta > 0$에서 $f(z) = \varrho_\delta(z - y)$로 (R)을 쓰자. (H)와 그 앞의 식을 $y$에 쓰면 왼쪽은 $u_f(x) = \mathfrak{v}(x - y) - w_y(x) = \mathfrak{G}_\Omega(x, y)$이고 $\delta$에 따르지 않는다. 오른쪽은
$$
\int_\Omega \varrho_\delta(z - y)\,\mathfrak{G}_\Omega(z, x)\,dz
$$
이고, $\mathfrak{G}_\Omega(\cdot, x)$가 $y$에서 연속이므로 $\delta \to 0$일 때 $\mathfrak{G}_\Omega(y, x)$로 간다. 그러므로 $\mathfrak{G}_\Omega(x, y) = \mathfrak{G}_\Omega(y, x)$이다. 이것을 (R)에 넣으면 (ii)이다.

**(5).** 항의 크기가 $2^{-k}$ 이하이므로 급수는 고르게 수렴하고 $g$는 연속이다. 해는 공의 푸아송 핵의 (2)에 의해 정확히 하나 있다. $\int_\Omega \lVert \operatorname{grad} u \rVert^2 < \infty$라 하자. $\partial_1u$, $\partial_2u$는 연속이므로 제곱적분가능하고 $u$는 유계이므로, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $J_\Omega u \in \mathbf{H}^1(\Omega)$이다. $u$는 $\overline{\Omega}$에서 연속이므로 [[boundary-trace-on-circles|원 위의 경계 자취]]의 (5)의 (i)에 의해 $J_\Omega u$의 경계 자취는 $g$가 주는 원소이다. 이것은 [[boundary-values-of-finite-energy|에너지가 유한한 경계값]]의 (4)에 어긋난다.
:::

## 예시와 반례

:::example[ㄱ자 영역의 푸아송 방정식을 어림하기]
$\Omega = (-1, 1)^2 - \{x : x_1 \ge 0,\ x_2 \le 0\}$에서 $\operatorname{lap} u = -1$, 경계에서 $u = 0$인 문제를 봅시다. 여집합이 닫힌 반평면 넷과 닫힌 사분면의 합집합이므로 [[exterior-cone-condition|바깥 원뿔 조건]]의 (3)의 (ii)에 의해 모든 경계점이 정칙이고, (2)에 의해 해가 정확히 하나 있습니다. 꼭짓점 $0$에 바깥 공이 닿지 않아 바깥 공 조건을 쓰는 정리로는 얻지 못하는 해입니다.

(4)에 의해 $u(x) = -\int_\Omega \mathfrak{G}_\Omega(x, y)\,dy \ge 0$이고, (3)을 $p = 0$, $\rho = \sqrt{2}$로 쓰면
$$
0 \le u(x) \le \frac{2 - \lVert x \rVert^2}{4}
$$
입니다. 점 $(-\frac{1}{2}, \frac{1}{2})$에서는 $u \le 0.375$입니다. 아래쪽은 이 점이 중심이고 $\Omega$에 포함되는 반지름 $\frac{1}{2}$의 원판에서 경계값이 $0$인 해 $\frac{1}{4}(\frac{1}{4} - \lVert x - p \rVert^2)$과 견주어 $u \ge 0.0625$를 얻습니다.
:::

:::counterexample[한 점을 뺀 공에서는 값 하나만 맞는다]
$n \ge 2$이고 $\Omega = B(0, 1) - \{0\}$이라 합시다. $\operatorname{lap} u = 2n$, 구면에서 $u = 0$, $u(0) = c$인 문제의 해는 $c = -1$일 때 $u(x) = \lVert x \rVert^2 - 1$입니다. 다른 $c$에서는 해가 없습니다. 있다면 $u(x) - (\lVert x \rVert^2 - 1)$을 $c + 1$로 나눈 함수가 구면에서 $0$이고 $0$에서 $1$인 고전적 해가 되는데, 페론의 방법의 (4)에 의해 그런 해는 없습니다. 정칙이 아닌 점이 있으면 (2)의 존재가 무너지지만 (3)의 유일성은 남습니다.
:::

## 확인 질문

:::check[(2)에서 $f$ 를 유계인 연속함수로 바꾸어도 될까요?]
$n = 1$이면 됩니다. $n \ge 2$이면 안 됩니다. 횔더 연속인 자료와 푸아송 방정식의 (3)에는 연속이지만 어떤 작은 공에서도 두 번 연속미분가능한 해가 없는 자료 $f_0$이 있습니다. 경계의 모양과는 상관없는 까닭입니다.
:::

:::check[에너지가 무한대인 해가 있다는 (5)는 고전적 해가 약한 해라는 정리에 어긋나지 않나요?]
어긋나지 않습니다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)은 경계값이 $\overline{\Omega}$에서 연속이고 $\Omega$에서 도함수가 제곱적분가능한 함수의 제한일 때의 것입니다. (5)의 $g$에는 그런 확장이 없습니다. 있다면 그 정리에 의해 $u$의 에너지가 유한해지기 때문입니다.
:::
