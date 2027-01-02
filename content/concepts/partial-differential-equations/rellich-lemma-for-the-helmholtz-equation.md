---
title: 헬름홀츠 방정식의 렐리히 보조정리
title_en: Rellich's Lemma for the Helmholtz Equation
aliases: [렐리히 보조정리, 먼 곳에서의 모양의 단사성, "Rellich's lemma", uniqueness of the far field]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35B40", "35P25"]
level: grad
summary: 물체 바깥의 해는 큰 구면 위의 제곱의 적분이 0 으로 가면 영함수이다. 여기서 에너지를 내보내지 않는 방사하는 해와 먼 곳에서의 모양이 0 인 방사하는 해가 영함수라는 것이 나온다. 모양에서 가까운 곳의 값을 되찾는 일이 오차에 얼마나 약한지도 어림한다.
requires: [spherical-mean-in-rn, radiation-condition, far-field-pattern, orthogonality-of-spherical-harmonics, spherical-hankel-functions, rellich-theorem, harmonic-homogeneous-polynomials, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, surface-integral-on-a-smooth-boundary, polar-coordinates-in-rn, bessel-differential-equation, cauchy-schwarz-inequality, linear-equation-of-order-n, hankel-functions, completeness-of-spherical-harmonics, uniqueness-of-fourier-coefficients, analyticity-of-helmholtz-solutions]
proof: full
sources:
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2.1절 Lemma 2.2 와 Remark 2.3 pp.4–5, Theorem 2.5 p.6"
    checked: original
    note: "출처는 평면에서 복소수 k 를 다루고, 양수 k 의 경우가 고전적인 보조정리라고 적는다(Remark 2.3). 해를 각의 지수함수로 나누어 계수가 베셀 방정식을 만족한다는 것과 한켈 함수의 점근식을 쓰는 길은 이 항목의 (1)과 같다. 출처는 급수를 항마다 미분하고, 이 항목은 그린 항등식으로 계수의 방정식을 얻는다. 3차원에서도 성립한다는 것은 출처가 증명 없이 적는다(p.6). 출처의 Theorem 2.5 는 먼 곳에서의 모양이 원의 열린 부분에서만 0 이어도 해가 0 이라고 하지만, 이 항목의 (3)은 모든 방향에서 0 일 때만 말한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$ 또는 $3$, $k > 0$, $R_0 \ge 0$이고 $u : \{x \in \mathbb{R}^n : \lVert x \rVert > R_0\} \to \mathbb{C}$는 두 번 연속미분가능하며 $\operatorname{lap} u + k^2u = 0$을 만족한다. $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$로 쓴다. $\mathsf{m}$은 [[spherical-mean-in-rn|구면 위의 평균]]이고 복소수값 함수에서는 실수부와 허수부로 나누어 정한다. 다음이 성립한다.

1. (**렐리히 보조정리**) $r \to \infty$일 때
   $$
   \int_{\lVert x \rVert = r}|u|^2\,d\sigma \to 0
   $$
   이면 $\lVert x \rVert > R_0$에서 $u = 0$이다. 방사 조건은 가정하지 않는다.
2. (**에너지를 내보내지 않는 해**) $u$가 [[radiation-condition|방사하는 해]]이고 어떤 $r > R_0$에서
   $$
   \int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \le 0
   $$
   이면 $\lVert x \rVert > R_0$에서 $u = 0$이다.
3. (**모양이 해를 정한다**) $u$가 방사하는 해이고 [[far-field-pattern|먼 곳에서의 모양]] $A$가 $0$이면 $\lVert x \rVert > R_0$에서 $u = 0$이다. 따라서 방사하는 두 해의 먼 곳에서의 모양이 같으면 두 해는 $\lVert x \rVert > R_0$에서 같다.

   (1), (2), (3)에서 $u$가 $\{x : \lVert x \rVert > R_0\}$을 품는 연결 열린집합 $\Omega$에서 정해진 해이면 $\Omega$ 전체에서 $u = 0$이다.
4. (**되찾기의 불안정성**) $n = 3$이고 $u$가 방사하는 해이며 $Y$가 $l$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]라 하자. $\mathsf{h}_l$은 [[spherical-hankel-functions|구면 한켈 함수]]이다.
   - (i) $r > R_0$에서
     $$
     \begin{aligned}
     &\mathsf{m}\bigl(u(r\omega)Y(\omega)\bigr) \\
     &\quad = i^{l+1}k\,\mathsf{m}(AY)\,\mathsf{h}_l(kr)
     \end{aligned}
     $$
     이고, 따라서 왼쪽의 절댓값은
     $$
     k\,|\mathsf{m}(AY)|\,\frac{(2l - 1)!!}{(kr)^{l+1}}
     $$
     이상이다.
   - (ii) $a > 0$이면, $\lVert x \rVert > 0$에서 방사하는 모든 해 $u$에 대하여
     $$
     \max_{\lVert x \rVert = a}|u(x)| \le C\max_{\mathbb{S}^2}|A|
     $$
     인 실수 $C$는 없다.
:::

:::english
Let $n$ be $2$ or $3$, $k > 0$, $R_0 \ge 0$, and let $u : \{x \in \mathbb{R}^n : \lVert x \rVert > R_0\} \to \mathbb{C}$ be twice continuously differentiable with $\operatorname{lap} u + k^2u = 0$. Write $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$; $\mathsf{m}$ is the mean over the sphere, taken for real and imaginary parts separately.

1. (**Rellich's lemma**) If
   $$
   \int_{\lVert x \rVert = r}|u|^2\,d\sigma \to 0
   $$
   as $r \to \infty$, then $u = 0$ for $\lVert x \rVert > R_0$. No radiation condition is assumed.
2. (**Solutions sending out no energy**) If $u$ is an outgoing solution and
   $$
   \int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \le 0
   $$
   for some $r > R_0$, then $u = 0$ for $\lVert x \rVert > R_0$.
3. (**The pattern determines the solution**) If $u$ is an outgoing solution whose far field pattern $A$ is $0$, then $u = 0$ for $\lVert x \rVert > R_0$. Hence two outgoing solutions with the same far field pattern agree for $\lVert x \rVert > R_0$.

   If in (1), (2), (3) $u$ is a solution on a connected open set $\Omega$ containing $\{x : \lVert x \rVert > R_0\}$, then $u = 0$ on all of $\Omega$.
4. (**Instability of the recovery**) Let $n = 3$, let $u$ be outgoing and $Y$ a spherical harmonic of degree $l$; $\mathsf{h}_l$ is the spherical Hankel function.
   - (i) For $r > R_0$
     $$
     \begin{aligned}
     &\mathsf{m}\bigl(u(r\omega)Y(\omega)\bigr) \\
     &\quad = i^{l+1}k\,\mathsf{m}(AY)\,\mathsf{h}_l(kr),
     \end{aligned}
     $$
     so the absolute value of the left side is at least
     $$
     k\,|\mathsf{m}(AY)|\,\frac{(2l - 1)!!}{(kr)^{l+1}} .
     $$
   - (ii) For $a > 0$ there is no real $C$ with
     $$
     \max_{\lVert x \rVert = a}|u(x)| \le C\max_{\mathbb{S}^2}|A|
     $$
     for all solutions $u$ that are outgoing in $\lVert x \rVert > 0$.
:::

## 직관

소볼레프 공간의 포함이 콤팩트하다는 [[rellich-theorem|렐리히 정리]]와는 다른 결과입니다. 같은 사람의 이름이 붙어 있을 뿐입니다.

헬름홀츠 방정식의 파동은 한번 떨기 시작하면 멀리 가도 그냥 사라지지 않습니다. $3$차원에서 물체 바깥의 파동은 아무리 약해도 $\frac{1}{r}$만큼은 남습니다. 구면의 넓이가 $r^2$으로 커지므로, $|u|^2$을 구면에서 더한 값은 $0$으로 가지 못합니다. (1)은 이 말을 뒤집어 놓은 것입니다. 구면에서 더한 값이 $0$으로 간다면 처음부터 파동이 없었습니다.

왜 그럴까요? 해를 방향에 대한 모양마다 나누면 각 모양의 크기는 $r$만의 함수이고, $3$차원에서 멀리 가면 $\frac{e^{ikr}}{r}$과 $\frac{e^{-ikr}}{r}$을 섞은 것이 됩니다. 이 둘은 서로 반대로 돌기 때문에 섞어서 지울 수 없습니다.

방사하는 해에서는 쓸모가 더 커집니다. 멀리에서의 크기는 떠나는 에너지와 같은 것이므로, 에너지가 나가지 않는다는 것만 알면 해가 영함수입니다. 바깥 문제의 해가 하나뿐이라는 증명이 여기에 기댑니다. 또 먼 곳에서의 모양 두 개가 같으면 그것을 만든 파동도 물체 가까이까지 같습니다.

그러나 (4)는 경고합니다. 모양이 해를 정하기는 하지만, 모양을 조금 잘못 재면 가까운 곳의 값은 터무니없이 틀릴 수 있습니다. 잔 무늬를 가진 파동은 물체 가까이에서는 세지만 멀리에서는 거의 보이지 않기 때문입니다.

## 증명

:::idea
$u$의 구면 위의 값을 구면조화함수(평면에서는 삼각함수)와 곱해 평균하면 $r$의 함수가 하나 나온다. 그것이 만족하는 상미분방정식을 그린 항등식으로 얻고, 그 해 가운데 충분히 빨리 줄어드는 것은 $0$뿐임을 본다.
:::

:::hint
$H$가 $l$차 조화인 동차다항식이고 $Y$가 그것을 단위구면으로 제한한 것일 때, 구면 껍질에서 $u$와 $H$에 그린의 둘째 항등식을 쓴다.
:::

:::hint
$\alpha e^{i\theta} + \beta e^{-i\theta}$가 $\theta \to \infty$에서 $0$으로 가면 $\theta = 2\pi m$과 $\theta = 2\pi m + \frac{\pi}{2}$에서의 극한을 견준다.
:::

:::proof
**계수의 방정식.** $n = 3$이면 $H$를 $l$차 [[harmonic-homogeneous-polynomials|조화인 동차다항식]]이라 하고, $n = 2$이면 $(x_1 + ix_2)^l$의 실수부나 허수부라 하자. 어느 경우에나 $H$는 실수값이고 $\mathbb{R}^n$에서 조화이며 $H(tx) = t^lH(x)$이고 $\langle \operatorname{grad} H(x), x \rangle = lH(x)$이다. $n = 2$에서는 $(x_1 + ix_2)^l$을 직접 미분하여 확인한다. $Y$를 $H$의 단위구면으로의 제한이라 하고
$$
g(r) = \mathsf{m}\bigl(u(r\omega)Y(\omega)\bigr) \quad (r > R_0)
$$
로 둔다. 구면 위의 평균의 (5)의 (ii)에 의해 $g$는 두 번 연속미분가능하고 $g'(r) = \mathsf{m}(\partial_ru(r\omega)Y(\omega))$이다. $R_0 < r_1 < r_2$인 껍질 $\{r_1 < \lVert x \rVert < r_2\}$는 경계가 매끄럽고([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)의 (ii)) 안쪽 구면에서 바깥쪽 법벡터는 $-\hat{x}$이다. 여기에 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (4)를 $u$와 $H$에 쓰자. $H\operatorname{lap} u - u\operatorname{lap} H = -k^2uH$이고 구면의 적분은 $n\kappa_nr^{n-1}\mathsf{m}$이므로([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (4)), 왼쪽을 극좌표로 쓰면([[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1))
$$
\begin{aligned}
&-k^2\int_{r_1}^{r_2}s^{n-1+l}g(s)\,ds \\
&\ = \Bigl[s^{n-1}\bigl(s^lg'(s) \\
&\qquad\quad - ls^{l-1}g(s)\bigr)\Bigr]_{s=r_1}^{s=r_2}
\end{aligned}
$$
이다. $r_2$로 미분하고 $r^{n-1+l}$로 나누면
$$
\begin{aligned}
&g'' + \frac{n - 1}{r}g' \\
&\ + \Bigl(k^2 - \frac{l(l + n - 2)}{r^2}\Bigr)g = 0
\end{aligned}
$$
이다. 따라서 $y(x) = g(x/k)$는 $n = 3$이면 구면 한켈 함수의 (1)의 (ii)의 방정식을, $n = 2$이면 차수가 $l$인 [[bessel-differential-equation|베셀 방정식]]을 $x > kR_0$에서 만족한다.

**(1).** $u$의 실수부와 허수부가 저마다 가정을 만족하므로 $u$가 실수값이라 해도 된다. $\mathsf{m}(f_1f_2)$는 구면 위의 실수값 연속함수의 내적이므로(구면 위의 평균의 (2)) [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&r^{n-1}|g(r)|^2 \\
&\ \le r^{n-1}\mathsf{m}(u(r\omega)^2)\,\mathsf{m}(Y^2) \\
&\ = \frac{\mathsf{m}(Y^2)}{n\kappa_n}\int_{\lVert x \rVert = r}u^2\,d\sigma \to 0
\end{aligned}
$$
이다. 곧 $x^{(n-1)/2}y(x) \to 0$이다.

두 방정식은 $y'' + \frac{n-1}{x}y' + q(x)y = 0$ 꼴이고 계수가 $(0, \infty)$에서 연속이다. 그러므로 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]에 의해, $(kR_0, \infty)$의 한 점에서 $y$와 값과 도함수가 같은 $(0, \infty)$의 해가 있고 그 해는 $(kR_0, \infty)$에서 $y$와 같다. 이 넓힌 해도 $y$로 쓴다. $n = 3$이면 구면 한켈 함수의 (2)에 의해 $y = \alpha\mathsf{h}_l + \beta\overline{\mathsf{h}_l}$인 복소수 $\alpha$, $\beta$가 있다.

$n = 3$이면 구면 한켈 함수의 (1)의 (iv)에 의해
$$
\begin{aligned}
&\alpha(-i)^{l+1}e^{ix} + \beta i^{l+1}e^{-ix} \\
&\quad \to 0
\end{aligned}
$$
이다. $x = 2\pi m$에서 $\alpha(-i)^{l+1} + \beta i^{l+1} = 0$이고 $x = 2\pi m + \frac{\pi}{2}$에서 $\alpha(-i)^{l+1} - \beta i^{l+1} = 0$이므로 $\alpha = \beta = 0$이고 $g = 0$이다. $n = 2$이면 $\sqrt{x}\,y(x) \to 0$이므로 [[hankel-functions|한켈 함수와 노이만 함수]]의 (1)의 (ii)에 의해 $g = 0$이다.

그러므로 $r > R_0$마다, $n = 3$이면 $u(r\omega)$와 모든 구면조화함수의 곱의 평균이 $0$이고 [[completeness-of-spherical-harmonics|구면조화함수의 완비성]]의 (5)에 의해 $u(r\omega) = 0$이다. $n = 2$이면 $\theta$의 연속인 $2\pi$-주기함수 $u(r\cos\theta, r\sin\theta)$의 푸리에 계수가 모두 $0$이므로 [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)에 의해 $0$이다.

**(2).** 방사 조건의 (4)에 의해 유량 $F$는 $r$와 상관없고 $F \ge 0$이므로 $F = 0$이고, $\int_{\lVert x \rVert = r}|u|^2\,d\sigma \to \frac{F}{k} = 0$이다. (1)을 쓴다.

**(3).** 먼 곳에서의 모양의 (2)에 의해 유량은 $k\int_{\mathbb{S}^{n-1}}|A|^2\,d\sigma = 0$이므로 (2)를 쓴다. 두 해의 차는 방사하는 해이고 그 모양은 모양의 차이다.

$\Omega$가 연결이고 $\lVert x \rVert > R_0$에서 $u = 0$이면 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (2)에 의해 $\Omega$에서 $u = 0$이다.

**(4)의 (i).** 계수의 방정식과 그 해의 꼴을 얻을 때에는 $u$의 크기에 대한 가정을 쓰지 않았다. $u$의 실수부와 허수부에 나누어 쓰고 더하면 $g(r) = \alpha\mathsf{h}_l(kr) + \beta\overline{\mathsf{h}_l(kr)}$인 복소수 $\alpha$, $\beta$가 있다. 방사 조건과 코시–슈바르츠 부등식을 실수부와 허수부에 나누어 쓰면
$$
\begin{aligned}
&r^2|g'(r) - ikg(r)|^2 \\
&\ \le r^2\,\mathsf{m}\bigl(|\partial_ru - iku|^2\bigr)\,\mathsf{m}(Y^2) \\
&\ \to 0
\end{aligned}
$$
이다(평균 안의 함수는 $r\omega$에서의 값이다). 구면 한켈 함수의 (1)의 (iv)에 의해 $r(g'(r) - ikg(r))$와 $-2i\beta i^{l+1}e^{-ikr}$의 차는 $0$으로 가므로 $\beta = 0$이다. 한편 먼 곳에서의 모양의 (1)에서 $re^{-ikr}g(r) \to \mathsf{m}(AY)$이고, 왼쪽은 $\frac{\alpha}{k}(-i)^{l+1}$로 간다. 따라서 $\alpha = i^{l+1}k\,\mathsf{m}(AY)$이다. 구면 한켈 함수의 (4)의 (ii)가 아래쪽 어림을 준다.

**(4)의 (ii).** $Y_l \ne 0$을 $l$차 구면조화함수라 하고 $u(x) = \mathsf{h}_l(kr)Y_l(\hat{x})$라 하자. 방사하는 해이고 $\max|A| = \frac{1}{k}\max|Y_l|$이다(먼 곳에서의 모양의 (3)의 (ii)). 그러므로
$$
\begin{aligned}
&\frac{\max_{\lVert x \rVert = a}|u|}{\max|A|} = k|\mathsf{h}_l(ka)| \\
&\quad \ge \frac{k\,(2l - 1)!!}{(ka)^{l+1}}
\end{aligned}
$$
이다. $l$이 $1$ 커질 때마다 오른쪽은 $\frac{2l + 1}{ka}$배가 되므로 $l \to \infty$에서 $\infty$로 발산한다.
:::

## 예시와 반례

:::example[두 점원으로 모양을 지울 수 있을까]
$3$차원에서 서로 다른 두 점 $y_1$, $y_2$에 놓은 점원의 세기를 $c_1$, $c_2$라 합시다. 먼 곳에서의 모양 $\frac{1}{4\pi}\bigl(c_1e^{-ik\langle \hat{x}, y_1 \rangle} + c_2e^{-ik\langle \hat{x}, y_2 \rangle}\bigr)$이 모든 방향에서 $0$이면 (3)에 의해 파동 $c_1\Phi_k(x - y_1) + c_2\Phi_k(x - y_2)$가 두 점 밖에서 모두 $0$입니다. $x \to y_1$로 보내면 $c_1 = 0$이고, 마찬가지로 $c_2 = 0$입니다. 점원을 서로 다른 점에 유한 개 놓아도 같은 까닭으로 모양을 완전히 지울 수는 없습니다.
:::

:::example[얼마나 불안정한가]
$k = 1$이라 합시다. 모양 $A$가 $10$차 구면조화함수이면 (4)의 (i)에 의해 $r = 1$에서의 크기는 $|A|$의 적어도 $19!! = 654729075$배입니다. 먼 곳에서의 모양을 백만 분의 일만큼 잘못 재면 그 오차가 $r = 1$에서는 $600$을 넘을 수 있습니다.
:::

:::counterexample[파수가 0 일 때]
$n = 3$이고 $k = 0$이면 (1)은 성립하지 않습니다. $u(x) = \frac{x_1}{r^3}$은 원점 밖에서 조화이고
$$
\int_{\lVert x \rVert = r}|u|^2\,d\sigma = \frac{4\pi}{3r^2} \to 0
$$
이지만 영함수가 아닙니다. 파수가 $0$이면 떨림이 없으므로 방향에 따라 바뀌는 부분이 얼마든지 빨리 줄어들 수 있습니다.
:::

:::counterexample[방사하지 않는 해에서 유량만 보기]
$n = 3$에서 $u = \frac{\sin(kr)}{r}$의 유량은 $0$이지만 $u$는 영함수가 아닙니다. 들어온 에너지가 그대로 나가기 때문입니다. (2)에서 방사한다는 가정을 뺄 수 없습니다.
:::

:::counterexample[연결이 아닌 영역]
$n = 3$이고 $\Omega$가 $\lVert x \rVert < 1$과 $\lVert x \rVert > 2$의 두 조각이면 바깥 조각에서 $u = 0$이어도 안쪽 조각에서는 아무 말도 할 수 없습니다. 안쪽 조각에서 $\frac{\sin(kr)}{r}$, 바깥 조각에서 $0$인 함수가 그렇습니다.
:::

## 확인 질문

:::check[(1)의 가정을 "$u(x) \to 0$"으로 바꾸어도 되나요?]
안 됩니다. $3$차원의 $\Phi_k$는 $0$으로 가지만 영함수가 아닙니다. 구면의 넓이까지 셈한 적분이 $0$으로 가야 합니다.
:::

:::check[방사하는 두 해의 먼 곳에서의 모양이 크기만 같고 위상이 다르면 두 해가 같나요?]
아닙니다. $i\,\Phi_k$와 $\Phi_k$의 모양은 크기가 같지만 두 해는 다릅니다. (3)은 복소수로서 같을 것을 요구합니다.
:::
