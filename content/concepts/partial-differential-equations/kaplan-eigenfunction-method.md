---
title: 캐플런의 고유함수 방법
title_en: Kaplan's Eigenfunction Method
aliases: [고유함수로 보이는 폭발, 캐플런의 방법, 첫째 고유함수와 폭발, Kaplan's method, eigenfunction method for blow-up, first moment method]
kind: method
field: partial-differential-equations
msc: ["35B44", "35K58", "35K57"]
level: grad
summary: 유계 영역에서 벽의 값이 0 인 방정식의 해가 유한한 시각에 폭발한다는 것을, 해에 첫째 고유함수를 곱해 적분한 수 하나로 보이는 방법이다. 반응항이 볼록이면 그 수가 상미분부등식을 만족하므로, 처음의 수가 문턱보다 크면 폭발하고 폭발 시각의 상계도 식으로 나온다.
requires: [reaction-diffusion-on-bounded-domains, reaction-diffusion-equation, connected-space, boundary-continuity-by-barriers, dirichlet-eigenvalues-of-a-bounded-open-set, first-dirichlet-eigenfunction, bounds-for-dirichlet-eigenfunctions, dirichlet-heat-kernel-of-a-domain, slope-inequalities-for-convex-functions, iterated-integrals-on-open-sets, parameter-integrals-over-open-sets, improper-integral, maximal-solutions-of-reaction-diffusion-equations, reflection-method-for-reaction-diffusion, invariant-rectangles-for-reaction-diffusion-systems]
sources:
  - ref: meglioli-punzo-semigroup-criteria
    loc: "1절, Theorem 3.3을 소개하는 문단과 그 증명의 생각 (pp.2–3), 3절 Remark 3.4 (p.14), 4절 Lemma 4.1 의 증명 (pp.18–19)"
    checked: original
    note: "출처는 볼록하고 단조증가인 반응항에서, 처음 값을 열흐름으로 옮긴 것의 크기가 어떤 값 이상이면 폭발한다고 하고 볼록성에서 수 하나의 미분부등식을 끌어낸다. 이 항목은 열흐름 대신 첫째 고유함수로 평균을 낸다. 미분부등식을 적분해 시각의 상계를 얻는 생각은 같고, 출처에서는 Lemma 4.1 의 증명이 그 적분을 한다. Remark 3.4 는 고정한 처음 값에 큰 수를 곱하면 폭발한다는 것이며 (3)과 같은 발상이다. (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega \subseteq \mathbb{R}^n$은 공집합이 아니고 유계이고 [[connected-space|연결]]인 열린집합이며 경계의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다. $\lambda_1$은 $\Omega$의 첫째 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]이고, $e_1$은 $\lambda_1$의 고유함수 가운데 $\Omega$에서 양수이고 $\int_\Omega e_1 = 1$인 것이다.

$f : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이고 $[0, \infty)$에서 볼록이며 $f(0) \ge 0$이다. $u_0 \ge 0$은 $\Omega$에서 유계인 연속함수이다. $u$는 경계값이 $0$이고 처음 값이 $u_0$인 [[reaction-diffusion-on-bounded-domains|디리클레 문제]] $\partial_tu = \operatorname{lap} u + f(u)$의 최대 해이고 $T^*$는 그 최대 존재 시각이다.

- **쓸 수 있는 때.** 영역이 유계이고 벽의 값이 $0$이며, 반응항이 볼록이고 일차식보다 빨리 커지며, 처음 값이 음이 아닐 때.
- **첫째 단계.** $\lambda_1$과 $e_1$을 구하고 $y(0) = \int_\Omega u_0e_1$을 계산한다. $y(0)$은 가운데에 무게를 둔 처음 값의 평균이다.
- **둘째 단계.** $f(s) = \lambda_1s$의 가장 큰 근 $s_1$을 찾는다. $s_1$보다 오른쪽에서 $f(s) > \lambda_1s$인지 확인한다.
- **셋째 단계.** $y(0) > s_1$이면 폭발한다. (2)의 적분이 폭발 시각의 상계이다.
- **안 되는 때.** $y(0) \le s_1$이면 아무 결론도 없다. 폭발하지 않는다는 뜻이 아니다. 부호가 바뀌는 처음 값, 볼록이 아닌 반응항에도 그대로는 쓸 수 없다.

$0 \le t < T^*$에서 $y(t) = \int_\Omega u(x, t)e_1(x)\,dx$라 하자. 다음이 성립한다.

1. (**수 하나의 부등식**) $u \ge 0$이고, $y$는 $[0, T^*)$에서 연속미분가능하며
   $$
   y'(t) \ge f(y(t)) - \lambda_1y(t)
   $$
   이다.
2. (**폭발과 시각의 상계**) $s_1 \ge 0$이고 모든 $s > s_1$에서 $f(s) > \lambda_1s$라 하자. $y(0) > s_1$이면
   $$
   T^* \le \int_{y(0)}^\infty \frac{ds}{f(s) - \lambda_1s}
   $$
   이다. 오른쪽의 이상적분이 수렴하면 $T^* < \infty$이고 해는 폭발한다.
3. (**거듭제곱**) $p > 1$이고 $f(s) = |s|^{p-1}s$라 하자. $y(0) > \lambda_1^{1/(p-1)}$이면
   $$
   T^* \le \frac{-\ln\bigl(1 - \lambda_1y(0)^{1-p}\bigr)}{(p - 1)\lambda_1}
   $$
   이다. 따라서 $u_0$이 영함수가 아니면, 큰 $c > 0$마다 처음 값이 $cu_0$인 해는 폭발한다.
4. (**언제나 폭발하는 반응항**) 모든 $s \ge 0$에서 $f(s) > \lambda_1s$이고 $\int_0^\infty \frac{ds}{f(s) - \lambda_1s}$가 수렴하면, 모든 $u_0 \ge 0$에서 $T^*$는 이 적분의 값 이하이다. 따라서 이 문제에는 $0$ 이상인 정상해가 없다. $\mu > 0$이고 $f(s) = \mu e^s$이면 이 조건은 $\mu e > \lambda_1$과 같다.
5. (**단열된 상자에서**) $\Omega$ 대신 열린 상자 $\mathsf{B}$의 모든 면에 노이만 조건을 주고 $u_0 \in C(\overline{\mathsf{B}})$, $u_0 \ge 0$이라 하자. $y$를 $u$의 평균 $\frac{1}{|\mathsf{B}|}\int_{\mathsf{B}} u\,dx$로 바꾸면 $(0, T^*)$에서 $y' \ge f(y)$이고, $\lambda_1$을 $0$으로 바꾼 (2)가 성립한다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded connected open set satisfying the exterior ball condition at every boundary point, $\lambda_1$ its first Dirichlet eigenvalue and $e_1$ the eigenfunction of $\lambda_1$ that is positive on $\Omega$ with $\int_\Omega e_1 = 1$.

Let $f : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz, convex on $[0, \infty)$, with $f(0) \ge 0$. Let $u_0 \ge 0$ be bounded and continuous on $\Omega$, $u$ the maximal solution of the Dirichlet problem $\partial_tu = \operatorname{lap} u + f(u)$ with boundary value $0$ and initial value $u_0$, and $T^*$ its maximal existence time.

- **When it applies.** The domain is bounded with boundary value $0$, the reaction is convex and grows faster than linearly, and the initial value is nonnegative.
- **Step 1.** Find $\lambda_1$ and $e_1$ and compute $y(0) = \int_\Omega u_0e_1$, an average of the initial value weighted towards the middle.
- **Step 2.** Find the largest root $s_1$ of $f(s) = \lambda_1s$ and check that $f(s) > \lambda_1s$ to the right of $s_1$.
- **Step 3.** If $y(0) > s_1$, the solution blows up. The integral in (2) is an upper bound for the blow-up time.
- **When it fails.** If $y(0) \le s_1$ there is no conclusion; this does not mean that there is no blow-up. As it stands the method does not apply to initial values that change sign or to reactions that are not convex.

For $0 \le t < T^*$ let $y(t) = \int_\Omega u(x, t)e_1(x)\,dx$. Then:

1. (**An inequality for one number**) $u \ge 0$, $y$ is continuously differentiable on $[0, T^*)$, and $y'(t) \ge f(y(t)) - \lambda_1y(t)$.
2. (**Blow-up and a bound for the time**) Let $s_1 \ge 0$ and $f(s) > \lambda_1s$ for all $s > s_1$. If $y(0) > s_1$, then $T^* \le \int_{y(0)}^\infty \frac{ds}{f(s) - \lambda_1s}$. If the improper integral converges, then $T^* < \infty$ and the solution blows up.
3. (**Powers**) Let $p > 1$ and $f(s) = |s|^{p-1}s$. If $y(0) > \lambda_1^{1/(p-1)}$, then $T^* \le \frac{-\ln(1 - \lambda_1y(0)^{1-p})}{(p - 1)\lambda_1}$. Hence, if $u_0$ is not the zero function, the solution with initial value $cu_0$ blows up for every large $c > 0$.
4. (**Reactions that always blow up**) If $f(s) > \lambda_1s$ for all $s \ge 0$ and $\int_0^\infty \frac{ds}{f(s) - \lambda_1s}$ converges, then $T^*$ is at most the value of this integral for every $u_0 \ge 0$. Hence the problem has no steady state that is $\ge 0$. For $\mu > 0$ and $f(s) = \mu e^s$ the condition is equivalent to $\mu e > \lambda_1$.
5. (**In an insulated box**) Replace $\Omega$ by an open box $\mathsf{B}$ with Neumann conditions on all faces, and let $u_0 \in C(\overline{\mathsf{B}})$, $u_0 \ge 0$. If $y$ is replaced by the mean $\frac{1}{|\mathsf{B}|}\int_{\mathsf{B}} u\,dx$ of $u$, then $y' \ge f(y)$ on $(0, T^*)$, and (2) holds with $\lambda_1$ replaced by $0$.
:::

## 직관

벽이 차가운 방에서 난로가 타고 있습니다. 뜨거울수록 더 세게 타는 난로입니다. 열은 벽으로 빠져나갑니다. 난로가 이길까요, 벽이 이길까요? 방 안의 온도를 자리마다 따라가는 것은 어렵습니다. 그래서 수 하나만 봅니다. 벽 가까이는 가볍게, 가운데는 무겁게 치는 평균 온도입니다.

무게를 첫째 고유함수로 잡는 데에 까닭이 있습니다. 확산만 있을 때 이 평균은 정확히 $\lambda_1$의 비율로 줄어듭니다. 벽이 열을 빼앗는 일이 수 하나로 적히는 것입니다. 반응이 하는 일은 $f(u)$의 평균인데, $f$가 볼록이면 이것은 평균의 $f$값보다 작지 않습니다. 뜨거운 곳이 고르지 않게 몰려 있을수록 난로에 유리하기 때문입니다. 그래서 평균은 상미분부등식 $y' \ge f(y) - \lambda_1y$를 따르고, 문턱을 넘어서 출발하면 유한한 시각에 끝없이 커집니다.

평균이 끝없이 커지려면 그 전에 해가 끝없이 커져야 합니다. 그래서 얻는 것은 폭발 시각의 상계이지 폭발 시각 자체가 아닙니다.

:::figure{name="kaplan-eigenfunction-method" alt="위 그림은 처음 크기가 2인 해의 최댓값과 평균이 시각 0.83쯤에서 끝없이 커지는 모습이다. 그 시각은 하계 0.5와 상계 1.01의 세로선 사이에 있다. 아래 그림은 처음 크기에 따른 하계, 계산한 폭발 시각, 상계의 세 곡선이 차례로 위에 놓인 것이다."}
$\Omega = (0, \pi)$, $f(s) = |s|s$, $u_0(x) = A\sin x$인 첫 예시입니다. 문턱은 $s_1 = 1$이고, $y(0) > 1$인 것은 $A > \frac{4}{\pi}$일 때입니다. $A$를 $\frac{4}{\pi}$ 쪽으로 줄이면 상계가 끝없이 커지다 없어지지만, $A = 1.2$처럼 그보다 작아도 폭발하는 해가 있습니다. 해와 폭발 시각 $T^*$는 방정식을 수치로 풀어 얻은 것입니다.
:::

## 왜 올바른가

:::idea
적분방정식에 $e_1$을 곱해 적분한다. 열핵의 대칭 때문에 열흐름이 $e_1$로 옮겨 가고, $e_1$은 열흐름으로 $e^{-\lambda_1t}$배가 될 뿐이다. 반응의 평균은 받침 직선으로 누른다.
:::

:::hint
유계인 연속함수 $\varphi$에서 $\int_\Omega (\mathsf{H}^\Omega_t\varphi)e_1 = e^{-\lambda_1t}\int_\Omega \varphi e_1$임을 먼저 보인다.
:::

:::hint
$y(t) > 0$일 때 $f$의 $y(t)$에서의 받침 직선에 $s = u(x, t)$를 넣고 $e_1$을 곱해 적분한다. 일차항은 사라진다.
:::

:::hint
$\Psi(y) = \int_{y(0)}^y \frac{ds}{f(s) - \lambda_1s}$의 $y = y(t)$에서의 값을 $t$로 미분한다.
:::

:::proof
**준비.** [[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]의 (1)에 의해 $\lambda_1$의 고유함수는 부호가 일정하고 상수배를 빼면 하나뿐이며, [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]]의 (1)과 (2)에 의해 유계이고 $\partial\Omega$에서 $0$으로 두면 $\overline{\Omega}$에서 연속이다. 그래서 $e_1$이 정해진다. $e^{-\lambda_1t}e_1(x)$는 유계이고 연속이며 경계에서 $0$인 열방정식의 고전적 해이므로 디리클레 문제의 (2)의 (ii)를 반응항 $0$에 쓰면 $\mathsf{H}^\Omega_te_1 = e^{-\lambda_1t}e_1$이다.

$\varphi$가 $\Omega$에서 유계이고 연속이며 $t > 0$이라 하자. [[dirichlet-heat-kernel-of-a-domain|영역의 열핵]] $p_\Omega(x, y, t)$는 $\overline{\Omega} \times \overline{\Omega}$에서 연속이고 $x$와 $y$에 대하여 대칭이다. $\Omega$가 유계이므로 [[iterated-integrals-on-open-sets|반복적분]]의 (2)와 (3)으로 적분의 순서를 바꾸면
$$
\begin{aligned}
&\int_\Omega (\mathsf{H}^\Omega_t\varphi)\,e_1\,dx \\
&\ = \int_\Omega \varphi(y)\,(\mathsf{H}^\Omega_te_1)(y)\,dy \\
&\ = e^{-\lambda_1t}\int_\Omega \varphi\,e_1\,dy \quad (\mathrm{A})
\end{aligned}
$$
이다.

**1의 증명.** $f(0) \ge 0$이므로 상수 $0$은 정상 아랫해이고, 디리클레 문제의 (5)에 의해 $u \ge 0$이다. $0 < T < T^*$라 하자. $[0, T]$에서 $u$와 $f(u)$는 유계이다. $u = \mathsf{H}^\Omega_tu_0 + \mathsf{W}_\Omega[f(u)]$에 $e_1$을 곱해 적분한다. 둘째 항의 피적분함수 $(\mathsf{H}^\Omega_{t-s}f(u(\cdot, s)))(x)e_1(x)$는 $\Omega \times (0, t)$에서 유계이고, [[parameter-integrals-over-open-sets|매개변수 적분]]의 (1)에 의해 연속이므로 적분의 순서를 바꿀 수 있다. $(\mathrm{A})$에 의해
$$
\begin{aligned}
y(t) &= e^{-\lambda_1t}y(0) \\
&\quad + \int_0^t e^{-\lambda_1(t - s)}g(s)\,ds, \\
g(s) &= \int_\Omega f(u(x, s))\,e_1(x)\,dx
\end{aligned}
$$
이다. 매개변수 적분의 (1)에 의해 $g$는 $[0, T]$에서 연속이다. 따라서 $y$는 연속미분가능하고 $y' = -\lambda_1y + g$이다.

$g(t) \ge f(y(t))$를 보이자. $y(t) = 0$이면 $u(\cdot, t)e_1$이 $0$ 이상인 연속함수이고 적분이 $0$이므로 $u(\cdot, t) = 0$이고 $g(t) = f(0)$이다. $y(t) > 0$이면 $y(t)$는 $[0, \infty)$의 끝점이 아니므로 [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식]]의 (3)에 의해 실수 $m$이 있어 모든 $s \ge 0$에서 $f(s) \ge f(y(t)) + m(s - y(t))$이다. $s = u(x, t)$를 넣고 $e_1$을 곱해 적분하면 $\int_\Omega e_1 = 1$이므로
$$
\begin{aligned}
g(t) &\ge f(y(t)) + m\bigl(y(t) - y(t)\bigr) \\
&= f(y(t))
\end{aligned}
$$
이다.

**2의 증명.** $G(s) = f(s) - \lambda_1s$로 두면 $s > s_1$에서 $G$는 연속이고 양수이다. $y(t) > s_1$인 동안 (1)에 의해 $y' \ge G(y) > 0$이다. 그래서 $y$는 $y(0)$ 아래로 내려갈 수 없고 $[0, T^*)$ 전체에서 $y \ge y(0) > s_1$이다. $\Psi(t) = \int_{y(0)}^{y(t)} \frac{ds}{G(s)}$라 하면 $\Psi' = \frac{y'}{G(y)} \ge 1$이므로 $0 \le t < T^*$에서
$$
t \le \Psi(t) \le \int_{y(0)}^\infty \frac{ds}{G(s)}
$$
이다. [[improper-integral|이상적분]]이 발산하면 $\infty$로 읽는다. $t$를 $T^*$로 보내면 (2)이다. $T^* < \infty$이면 디리클레 문제의 (3)에 의해 해는 폭발한다.

**3의 증명.** $[0, \infty)$에서 $f(s) = s^p$은 볼록이고 $s > s_1 = \lambda_1^{1/(p-1)}$이면 $s^p > \lambda_1s$이다. $\omega = s^{1-p}$로 바꾸면 $d\omega = (1 - p)s^{-p}\,ds$이고 $s^p - \lambda_1s = s^p(1 - \lambda_1\omega)$이므로, $y_0 = y(0)$일 때
$$
\begin{aligned}
&\int_{y_0}^\infty \frac{ds}{s^p - \lambda_1s} \\
&\quad = \frac{1}{p - 1}\int_0^{y_0^{1-p}} \frac{d\omega}{1 - \lambda_1\omega} \\
&\quad = \frac{-\ln(1 - \lambda_1y_0^{1-p})}{(p - 1)\lambda_1}
\end{aligned}
$$
이다. $u_0 \ge 0$이 영함수가 아니면 $\int_\Omega u_0e_1 > 0$이고, 처음 값이 $cu_0$이면 $y(0)$은 그 $c$배이다.

**4의 증명.** $y(t) \ge 0$이고 $[0, \infty)$에서 $G > 0$이므로 (2)의 증명이 $y(0) = 0$일 때도 그대로 통하고, $\int_{y(0)}^\infty \frac{ds}{G} \le \int_0^\infty \frac{ds}{G}$이다. $0$ 이상이고 경계에서 $0$인 정상해 $U \in C(\overline{\Omega})$가 있으면 처음 값이 $U$인 해는 모든 시각에 $U$이므로 $T^* = \infty$가 되어 어긋난다. $f(s) = \mu e^s$이면 $s > 0$에서 $\frac{e^s}{s}$의 최솟값은 $s = 1$에서의 $e$이므로, 모든 $s \ge 0$에서 $\mu e^s > \lambda_1s$인 것은 정확히 $\mu e > \lambda_1$일 때이다. 이때 $s \to \infty$에서 $G(s) \ge \frac{\mu}{2}e^s$이므로 적분은 수렴한다.

**5의 증명.** $f(0) \ge 0$이므로 [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형]]의 (2)를 $[0, \infty)$에 써서 $u \ge 0$이다. [[reflection-method-for-reaction-diffusion|반사법]]의 (4)에 의해 $y$는 $[0, T^*)$에서 연속이고 $(0, T^*)$에서 $y' = \frac{1}{|\mathsf{B}|}\int_{\mathsf{B}} f(u)\,dx$이다. $e_1$의 자리에 $\frac{1}{|\mathsf{B}|}$을 넣은 (1)의 논증으로 $y' \ge f(y)$이고, (2)의 증명에서 $\lambda_1$을 $0$으로 바꾸면 된다. $T^* < \infty$일 때의 폭발은 반사법의 (1)이다.
:::

## 예시와 반례

:::example[구간에서 상계와 실제 시각 견주기]
$\Omega = (0, \pi)$, $f(s) = |s|s$, $u_0(x) = A\sin x$($A > 0$)라 합시다. $u \ge 0$이므로 반응항은 $u^2$입니다. $\lambda_1 = 1$, $e_1(x) = \frac{1}{2}\sin x$이고
$$
y(0) = \frac{A}{2}\int_0^\pi \sin^2 x\,dx = \frac{\pi A}{4}
$$
입니다. (3)은 $A > \frac{4}{\pi} \approx 1.273$이면 폭발하고 $T^* \le -\ln\bigl(1 - \frac{4}{\pi A}\bigr)$라고 말합니다. [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]의 (5)에서 오는 하계는 $T^* \ge \frac{1}{A}$입니다. 이 하계는 디리클레 문제에서도 성립합니다. 방정식을 수치로 풀어 얻은 폭발 시각과 나란히 적으면 다음과 같습니다.

| $A$ | 하계 | 계산한 $T^*$ | 상계 |
|---|---|---|---|
| $1.5$ | $0.667$ | $1.449$ | $1.889$ |
| $2$ | $0.5$ | $0.831$ | $1.012$ |
| $4$ | $0.25$ | $0.316$ | $0.383$ |

이 표에서는 처음 값이 클수록 상계와 하계가 모두 실제 시각에 가깝습니다.
:::

:::example[스스로 불이 붙는 방]
$\Omega = (0, \pi)$, $f(s) = \mu e^s$이고 $u_0 = 0$이라 합시다. 처음에는 벽과 똑같이 차가운 방입니다. (4)에 의해 $\mu > \frac{1}{e} \approx 0.368$이면 해는 반드시 폭발합니다. $\mu = 1$이면 상계는
$$
\int_0^\infty \frac{ds}{e^s - s} \approx 1.359
$$
이고, 방정식을 수치로 풀면 폭발 시각은 약 $1.241$입니다. 처음 값이 아무리 낮아도 소용없습니다. 반응이 $0$에서도 열을 내고, 어느 온도에서도 벽이 빼앗는 것보다 많이 내기 때문입니다.
:::

:::counterexample[문턱 아래라고 안전하지는 않다]
첫 예시에서 $A = 1.2$이면 $y(0) = 0.3\pi \approx 0.942 < 1$입니다. (3)은 아무 말도 하지 않습니다. 그런데 수치로 풀어 보면 이 해는 시각 약 $3.50$에 폭발합니다. 해의 모양이 $\sin x$에서 벗어나 가운데가 뾰족해지면 $u^2$의 평균이 평균의 제곱보다 뚜렷이 커지는데, 받침 직선은 이 차이를 버립니다. $y(0) > s_1$은 폭발의 충분조건일 뿐입니다.
:::

:::counterexample[볼록이 아니면]
$f(s) = s(1 - s)$는 $f(0) = 0$이지만 볼록이 아닙니다. $\Omega = (0, \ell)$에서 $\ell > \pi$이면 $0$ 가까이에서 $f(s) > \lambda_1s$입니다. 그러나 $0 \le u_0 \le 1$인 해는 늘 $0$과 $1$ 사이에 있고 폭발하지 않습니다. 큰 $s$에서 $f(s) < \lambda_1s$이므로 둘째 단계에서 걸립니다.
:::

## 확인 질문

:::check[단열된 상자에서 $f(s) = |s|s$이고 처음 값이 $0$ 이상이며 영함수가 아니면 반드시 폭발합니까?]
그렇습니다. (5)에서 $s_1 = 0$으로 둘 수 있고 평균 $y(0)$이 양수이므로 $T^* \le \int_{y(0)}^\infty \frac{ds}{s^2} = \frac{1}{y(0)}$입니다. 벽이 열을 빼앗지 않으므로 문턱이 $0$입니다. 처음 값이 상수이면 등식입니다.
:::

:::check[$e_1$ 대신 둘째 고유함수를 곱하면 무엇이 깨집니까?]
둘째 고유함수는 부호가 바뀝니다. 받침 직선의 부등식에 음수인 무게를 곱하면 부등호가 뒤집히므로, $f(u)$의 평균을 아래에서 누를 수 없습니다. 이 방법에는 무게가 모든 점에서 양수라는 것이 필요하고, 그런 고유함수는 첫째뿐입니다.
:::
