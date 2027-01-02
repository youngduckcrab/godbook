---
title: 키르히호프 공식
title_en: Kirchhoff's Formula for the Wave Equation
aliases: [파동방정식의 키르히호프 공식, 3차원 파동방정식의 초깃값 문제의 해, Kirchhoff's formula, Poisson–Kirchhoff formula]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15", "35C15"]
level: grad
summary: 3차원 파동방정식의 초깃값 문제의 해를 처음 자료의 구면 평균으로 적는다. 한 점의 값은 그 점을 중심으로 하고 반지름이 전파 거리인 구면 위의 자료만으로 정해지고, 처음 모양의 기울기가 식에 들어온다.
requires: [wave-equation-in-several-dimensions, spherical-means-of-a-wave, finite-propagation-speed-of-waves, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, general-solution-of-the-wave-equation, dalembert-formula, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, cauchy-schwarz-inequality, interval, norm-in-inner-product-space, standard-inner-product]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Higher Odd Dimensional Spaces 절, 홀수 차원의 정리는 wave_equ_Rn.tex:765–782, n = 3 의 식은 862–871, n = 3 의 직접 증명은 873–960"
    checked: original
    note: "공식은 출처의 n = 3 의 식이다. 출처의 직접 증명은 rM 에 달랑베르 공식을 쓰고 r 를 0 으로 보낸다. 이 사이트는 그 계산을 (4)에 쓰고, 공식이 정말 해라는 것은 t𝗆(φ(x + ctω)) 가 해라는 것을 직접 미분해 보인다. 크기의 어림 (3)과 끝 시각이 있는 해의 (4)는 이 사이트에서 썼다."
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1.3절, Lemma 1.8 의 (i)의 식 (1.16) (p.6)"
    checked: original
    note: "3차원에서 처음 속도의 몫을 구면 위의 적분에 1/(4πt) 를 곱한 꼴로 적는다. 전파 속도가 1 일 때 (1)의 g 의 몫과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $c$는 양의 실수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$, $\mathbb{R}^3 \times I$에서의 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고, 구면 $\mathbb{S}^2$ 위의 평균 $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$는 그 [[norm-in-inner-product-space|노름]]이다.

(1)–(3)에서 $f : \mathbb{R}^3 \to \mathbb{R}$는 [[k-times-continuously-differentiable|세 번 연속미분가능]]하고 $g : \mathbb{R}^3 \to \mathbb{R}$는 두 번 연속미분가능하다고 하자.

1. (**키르히호프 공식**) $\mathbb{R}^3 \times \mathbb{R}$에서
   $$
   \begin{aligned}
   u(x, t) &= \partial_t\Bigl(t\,\mathsf{m}\bigl(f(x + ct\omega)\bigr)\Bigr) \\
   &\quad + t\,\mathsf{m}\bigl(g(x + ct\omega)\bigr)
   \end{aligned}
   $$
   로 정한 $u$는 두 번 연속미분가능하고, 초깃값이 $f$, $g$인 파동방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u$의 해이다. 이런 해는 하나뿐이다.
2. (미분을 한 꼴) (1)의 $u$는 $\mathbb{R}^3 \times \mathbb{R}$의 모든 점에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \mathsf{m}\bigl(f(x + ct\omega) \\
   &\quad + ct\,\langle \operatorname{grad} f(x + ct\omega), \omega \rangle \\
   &\quad + t\,g(x + ct\omega)\bigr)
   \end{aligned}
   $$
   이다.
3. (크기) $K, L, N$이 $0$ 이상인 실수이고, $\lVert y - x \rVert = c|t|$인 모든 $y$에서 $|f(y)| \le K$, $\lVert \operatorname{grad} f(y) \rVert \le L$, $|g(y)| \le N$이면
   $$
   |u(x, t)| \le K + c|t|L + |t|N
   $$
   이다.
4. (**모든 해**) $I$가 $0$을 품고 점을 둘 이상 갖는 [[interval|구간]]이고, $u$가 $\mathbb{R}^3 \times I$에서 파동방정식의 해라 하자. $f$와 $g$가 $u$의 초깃값이면, $\mathbb{R}^3 \times I$의 모든 점에서 (2)의 식이 성립한다. 여기서는 $f$와 $g$의 매끄러움을 따로 가정하지 않는다($f$는 연속미분가능하고 $g$는 연속이라는 것이 해의 뜻에서 나온다).
:::

:::english
The space dimension is $3$ and $c$ is a positive real number. Points $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$, solutions on $\mathbb{R}^3 \times I$ and initial data are those of the entry on the wave equation in several dimensions, $\mathsf{m}$ is the mean over the unit sphere $\mathbb{S}^2$, $\langle \cdot, \cdot \rangle$ is the standard inner product and $\lVert \cdot \rVert$ its norm. In (1)–(3) let $f : \mathbb{R}^3 \to \mathbb{R}$ be three times and $g : \mathbb{R}^3 \to \mathbb{R}$ twice continuously differentiable.

1. (**Kirchhoff's formula**) The function $u(x, t) = \partial_t\bigl(t\,\mathsf{m}(f(x + ct\omega))\bigr) + t\,\mathsf{m}(g(x + ct\omega))$ on $\mathbb{R}^3 \times \mathbb{R}$ is twice continuously differentiable and is a solution of $\partial_t\partial_tu = c^2\operatorname{lap} u$ with initial data $f$, $g$. It is the only such solution.
2. (Differentiated form) At all points of $\mathbb{R}^3 \times \mathbb{R}$ the function $u$ of (1) satisfies $u(x, t) = \mathsf{m}\bigl(f(x + ct\omega) + ct\,\langle \operatorname{grad} f(x + ct\omega), \omega \rangle + t\,g(x + ct\omega)\bigr)$.
3. (Size) If $K, L, N \ge 0$ and $|f(y)| \le K$, $\lVert \operatorname{grad} f(y) \rVert \le L$, $|g(y)| \le N$ for all $y$ with $\lVert y - x \rVert = c|t|$, then $|u(x, t)| \le K + c|t|L + |t|N$.
4. (**All solutions**) Let $I$ be an interval with at least two points containing $0$ and let $u$ be a solution of the wave equation on $\mathbb{R}^3 \times I$. If $f$ and $g$ are the initial data of $u$, then the formula of (2) holds at all points of $\mathbb{R}^3 \times I$. No smoothness of $f$ and $g$ is assumed here (that $f$ is continuously differentiable and $g$ continuous follows from the notion of solution).
:::

## 직관

처음에 공간 곳곳에서 한꺼번에 작은 소리가 났다고 합시다. 시각 $t$에 $x$에 있는 사람에게 막 도착하는 소리는 거리가 꼭 $ct$인 곳에서 난 것입니다. 그러므로 $u(x, t)$는 반지름이 $ct$인 구면 위의 자료를 모은 값일 것입니다. 키르히호프 공식은 그 모으는 방법이 평균이라고 말합니다.

처음 속도 $g$의 몫에 $t$가 곱해지는 까닭은 자료가 상수일 때 보입니다. $g = 1$이면 모든 점이 똑같이 움직이므로 $u = t$입니다. 처음 모양 $f$의 몫은 $g$의 몫을 시각으로 미분한 것입니다. 처음 속도가 $f$인 해의 시각 미분은 다시 해이고 그 처음 모양이 $f$이기 때문입니다.

이 미분 때문에 $f$의 기울기가 식에 들어옵니다. 한 차원의 달랑베르 공식에는 $f$의 값만 나왔습니다. 세 차원에서는 구면 위의 작은 경사들이 한 점으로 모여 쌓일 수 있고, 그래서 해는 처음 모양보다 높아질 수도, 거칠어질 수도 있습니다. $f$에 한 번 더 미분가능하다는 가정을 두는 까닭입니다.

회로의 전류 법칙과 그래프의 생성나무를 세는 정리에도 키르히호프의 이름이 붙어 있습니다. 같은 사람의 이름이지만 이 공식과는 다른 내용입니다.

## 증명

:::idea
$\varphi$가 충분히 매끄러우면 $t\,\mathsf{m}(\varphi(x + ct\omega))$는 처음 모양이 $0$이고 처음 속도가 $\varphi$인 해이다. 이것을 시각으로 미분한 것은 처음 모양이 $\varphi$이고 처음 속도가 $0$인 해이다.
:::

:::hint
$M(x, r) = \mathsf{m}(\varphi(x + r\omega))$로 두고 $tM(x, ct)$를 $t$로 두 번 미분해 다르부 방정식과 견주어 보라.
:::

:::hint
(4)에서는 $x$를 고정하고 $rM(x, r, t)$가 줄의 방정식의 해라는 것을 쓴다.
:::

:::proof
**준비.** $k \ge 2$이고 $\varphi : \mathbb{R}^3 \to \mathbb{R}$가 $k$번 연속미분가능하다고 하자. $M(x, r) = \mathsf{m}(\varphi(x + r\omega))$는 $\mathbb{R}^4$에서 $k$번 연속미분가능하다([[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (4)의 (i)). 따라서
$$
S_\varphi(x, t) = t\,M(x, ct)
$$
도 $\mathbb{R}^3 \times \mathbb{R}$에서 $k$번 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (5)). $M$의 편도함수의 값을 $(x, ct)$에서 잡으면
$$
\begin{aligned}
\partial_tS_\varphi &= M + ct\,\partial_rM, \\
\partial_t\partial_tS_\varphi &= 2c\,\partial_rM + c^2t\,\partial_r\partial_rM
\end{aligned}
$$
이다. $t \ne 0$이면 둘째 줄은 $c^2t\bigl(\partial_r\partial_rM + \frac{2}{ct}\,\partial_rM\bigr)$이고, 같은 항목의 (4)의 (ii)를 $n = 3$, $r = ct$로 쓰면 이것은 $c^2t\operatorname{lap}_xM = c^2\operatorname{lap} S_\varphi$이다. $t = 0$이면 $\partial_rM(x, 0) = 0$((4)의 (iii))이므로 양쪽이 모두 $0$이다. 곧 $S_\varphi$는 파동방정식의 해이다. 초깃값은
$$
\begin{aligned}
S_\varphi(x, 0) &= 0, \\
\partial_tS_\varphi(x, 0) &= M(x, 0) = \varphi(x)
\end{aligned}
$$
이고, $\partial_t\partial_tS_\varphi(x, 0) = 0$이다.

**1의 증명.** $S_g$는 초깃값이 $0$, $g$인 해이다. $S_f$는 세 번 연속미분가능한 해이므로 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (5)에 의해 $\partial_tS_f$도 해이고, 그 초깃값은 $\partial_tS_f(x, 0) = f(x)$와 $\partial_t\partial_tS_f(x, 0) = 0$이다. $u = \partial_tS_f + S_g$는 같은 항목의 (1)의 (i)에 의해 해이고 초깃값은 $f$, $g$이다. 하나뿐인 것은 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)이다.

**2의 증명.** $M(x, r) = \mathsf{m}(f(x + r\omega))$로 두자. 평균 안에서 미분하면([[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (5)의 (ii)) 모든 실수 $r$에서
$$
\begin{aligned}
&\partial_rM(x, r) \\
&\quad = \mathsf{m}\bigl(\langle \operatorname{grad} f(x + r\omega), \omega \rangle\bigr)
\end{aligned} \quad (\dagger)
$$
이다. $\partial_tS_f = M + ct\,\partial_rM$에 $r = ct$로 넣고 $\mathsf{m}$의 선형성을 쓴다.

**3의 증명.** $\omega \in \mathbb{S}^2$이면 $y = x + ct\omega$는 $\lVert y - x \rVert = c|t|$를 만족하고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|\langle \operatorname{grad} f(y), \omega \rangle| \le L$이다. 따라서 (2)에서 평균하는 함수의 절댓값은 $K + c|t|L + |t|N$ 이하이고, 평균 (1)의 (ii)에 의해 $u$도 그렇다.

**4의 증명.** $x$를 고정하고 $N(r, t) = r\,\mathsf{m}(u(x + r\omega, t))$로 두자. [[spherical-means-of-a-wave|파동의 구면 평균]]의 (3)에 의해 $N$은 $\mathbb{R} \times I$에서 $\partial_t\partial_tN = c^2\,\partial_r\partial_rN$의 해이고 $u(x, t) = \partial_rN(0, t)$이다. [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (4)에 의해 $\mathbb{R} \times I^\circ$에서 $N$과 같은 $\mathbb{R}^2$의 해 $\widehat{N}$이 있다. $N$과 그 일계 편도함수는 $\mathbb{R} \times I$까지 연속이므로 $\mathbb{R} \times I$에서도 $N = \widehat{N}$, $\partial_rN = \partial_r\widehat{N}$, $\partial_tN = \partial_t\widehat{N}$이다. $M_f(r) = \mathsf{m}(f(x + r\omega))$, $M_g(r) = \mathsf{m}(g(x + r\omega))$라 하면, 파동의 구면 평균의 (1)의 (iii)에 의해 $\widehat{N}$의 초깃값은
$$
\varphi(r) = rM_f(r), \quad \gamma(r) = rM_g(r)
$$
이다. [[dalembert-formula|달랑베르 공식]]의 (1)의 (iii)에 의해 $\varphi$는 두 번, $\gamma$는 한 번 연속미분가능하고 $\widehat{N}$은 이 둘의 달랑베르 식이다. 그 (1)의 (ii)를 $(0, t)$에서 쓰면
$$
\begin{aligned}
u(x, t) &= \tfrac12\bigl(\varphi'(ct) + \varphi'(-ct)\bigr) \\
&\quad + \tfrac{1}{2c}\bigl(\gamma(ct) - \gamma(-ct)\bigr) \\
&= \varphi'(ct) + \tfrac1c\gamma(ct)
\end{aligned}
$$
이다. 마지막 등식은 $\varphi$와 $\gamma$가 홀함수라는 데서 나온다. $f$는 여러 차원의 파동방정식의 (6)에 의해 연속미분가능하므로 $(\dagger)$가 성립하고, $\varphi'(ct) = M_f(ct) + ct\,M_f'(ct)$이며 $\frac1c\gamma(ct) = t\,M_g(ct)$이다. 이것이 (2)의 식이다.
:::

## 예시와 반례

:::example[처음 속도가 좌표의 제곱일 때]
$f = 0$, $g(x) = x_1^2$이라 합시다. $\mathsf{m}(\omega_1) = 0$, $\mathsf{m}(\omega_1^2) = \frac13$이므로
$$
\begin{aligned}
u(x, t) &= t\,\mathsf{m}\bigl((x_1 + ct\omega_1)^2\bigr) \\
&= t\,x_1^2 + \frac{c^2t^3}{3}
\end{aligned}
$$
입니다. $\partial_t\partial_tu = 2c^2t$이고 $\operatorname{lap} u = 2t$이므로 방정식이 맞고, $t = 0$에서 값은 $0$, 시각 미분은 $x_1^2$입니다.
:::

:::example[처음 모양보다 높아지는 해]
$\theta(s) = (1 - s^2)^4$이고 $4 \le \lVert x \rVert \le 6$에서 $f(x) = \theta(\lVert x \rVert - 5)$, 그 밖에서 $f = 0$이며 $g = 0$이라 합시다. $f$는 세 번 연속미분가능하고 값은 $0$과 $1$ 사이입니다. 중심이 $0$인 구면 위에서 $f$와 기울기의 바깥 방향 성분이 상수이므로, (2)를 $x = 0$에서 쓰면 $4 \le ct \le 6$에서
$$
\begin{aligned}
u(0, t) &= \theta(ct - 5) \\
&\quad + ct\,\theta'(ct - 5)
\end{aligned}
$$
입니다. $ct = 4.5$이면 $\theta(-\frac12) = \bigl(\frac34\bigr)^4 \approx 0.316$, $\theta'(-\frac12) = 4\bigl(\frac34\bigr)^3 \approx 1.688$이므로 $u(0, t) \approx 7.91$입니다. 처음 모양은 높이가 $1$을 넘지 않았는데, 안쪽으로 모인 파동은 중심에서 그 일곱 배를 넘습니다.
:::

:::counterexample[두 번 연속미분가능한 처음 모양]
$c = 1$, $g = 0$이고 $\lVert x \rVert \le 1$에서 $f(x) = (1 - \lVert x \rVert^2)^{5/2}$, 그 밖에서 $f = 0$이라 합시다. $f$는 두 번 연속미분가능합니다. $\mathbb{R}^3 \times \mathbb{R}$에서 초깃값이 $f$, $g$인 해 $u$가 있다면 (4)에 의해 $0 < t < 1$에서
$$
\begin{aligned}
u(0, t) &= (1 - t^2)^{5/2} \\
&\quad - 5t^2(1 - t^2)^{3/2}
\end{aligned}
$$
입니다. 해는 두 번 연속미분가능하므로 $t \to 1$일 때 이 함수의 이계도함수는 수렴해야 합니다. 그런데 둘째 항의 이계도함수에는 $-15t^4(1 - t^2)^{-1/2}$이 들어 있고 나머지 항은 모두 유계이므로 이계도함수는 한없이 작아집니다. 따라서 그런 해는 없습니다. 한 차원에서는 두 번 연속미분가능한 처음 모양이면 해가 있었습니다.
:::

## 확인 질문

:::check[$t < 0$일 때도 공식이 성립합니까? $g$의 몫의 부호는 어떻게 됩니까?]
성립합니다. $\mathsf{m}(g(x + ct\omega))$는 $t$를 $-t$로 바꾸어도 같으므로 $g$의 몫 $t\,\mathsf{m}(g(x + ct\omega))$는 $t$의 홀함수입니다. $f$의 몫은 홀함수를 미분한 것이므로 짝함수입니다.
:::

:::check[$f$와 $g$가 모두 조화함수이면 해는 무엇입니까?]
조화함수의 구면 평균은 중심의 값이므로 $\mathsf{m}(f(x + ct\omega)) = f(x)$이고 $u(x, t) = f(x) + t\,g(x)$입니다. $\operatorname{lap} u = 0 = \partial_t\partial_tu$이므로 맞습니다.
:::
