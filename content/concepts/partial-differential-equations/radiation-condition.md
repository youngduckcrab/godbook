---
title: 방사 조건
title_en: Radiation Condition
aliases: [좀머펠트 방사 조건, 방사하는 해, 나가는 해, Sommerfeld radiation condition, outgoing solution, radiating solution]
kind: definition
field: partial-differential-equations
msc: ["35J05", "35B40", "35P25"]
level: grad
summary: 물체 바깥에서 헬름홀츠 방정식의 해가 나가는 파동이라는 것을 큰 구면 위의 적분으로 정한다. 점마다의 좀머펠트 조건과의 관계, 나가는 해의 기본 예, 켤레와 평면파가 나가지 않는다는 것, 나가는 해의 크기와 에너지 유량의 관계를 증명한다.
requires: [surface-integral-on-a-smooth-boundary, time-harmonic-waves, fundamental-solution-of-the-helmholtz-equation, orthogonality-of-spherical-harmonics, spherical-hankel-functions, hankel-functions, spherical-mean-in-rn, harmonic-homogeneous-polynomials, bessel-differential-equation, energy-flux-of-time-harmonic-waves]
proof: full
sources:
  - ref: moiola-spence-acoustic-transmission
    loc: "2.2절 Definition 2.2 식 (2.1) p.4"
    checked: original
    note: "출처의 좀머펠트 방사 조건은 모든 방향에서 고르게 r^((d−1)/2)(∂u/∂r − iκu) 가 0 으로 간다는 것이다. 이 항목의 정의는 구면 위의 적분의 꼴이고, (1)에서 출처의 조건이 이것을 준다는 것을 보인다."
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2절 pp.2–3"
    checked: original
    note: "평면의 장애물에서 산란파가 나간다는 것을 경계 위의 적분 표현으로 정하고, k 의 허수부가 0 이상이면 그것이 점마다의 좀머펠트 조건과 같다고 적는다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.1절 식 (594)–(595) pp.186–187"
    checked: original
    note: "한 차원에서 오른쪽 끝의 ∂ₓy − iky → 0 과 왼쪽 끝의 ∂ₓy + iky → 0 을 방사 조건, 또는 무한대에서의 나가는 파동이라고 부른다. 원천 밖에서는 극한이 아니라 등식으로 적을 수 있다는 (594)는 예시 '한 차원의 방사 조건'과 같은 대상이다. 출처의 (594)의 둘째 줄에는 오른쪽이 ikx 로 인쇄되어 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$ 또는 $3$, $k > 0$, $R_0 \ge 0$이고 $E = \{x \in \mathbb{R}^n : \lVert x \rVert > R_0\}$이다. $x \ne 0$에서 $\hat{x} = \lVert x \rVert^{-1}x$, $\partial_ru(x) = \langle \operatorname{grad} u(x), \hat{x} \rangle$으로 쓴다. $r > R_0$이고 $h : E \to \mathbb{C}$가 연속일 때 $\int_{\lVert x \rVert = r}h\,d\sigma$는 공 $B(0, r)$의 [[surface-integral-on-a-smooth-boundary|경계 위의 적분]]이고, 복소수값이면 실수부와 허수부로 나누어 정한다. 시간 인수는 [[time-harmonic-waves|한 진동수로 진동하는 파]]의 $\exp(-i\sigma t)$이다.

**방사 조건.** $u : E \to \mathbb{C}$가 두 번 연속미분가능하고 $E$에서 $\operatorname{lap} u + k^2u = 0$이며
$$
\lim_{r \to \infty}\int_{\lVert x \rVert = r}|\partial_ru - iku|^2\,d\sigma = 0
$$
일 때, $u$가 **방사 조건**(radiation condition)을 만족한다, 또는 **방사하는 해**(outgoing solution)라고 한다. $E$를 품는 열린집합에서 정해진 해는 $E$로 제한한 것이 그럴 때 방사한다고 한다. $R_0$을 더 큰 수로 바꾸어도 뜻은 같다. 다음이 성립한다. (1), (3), (4)에서 $u$는 $E$에서 두 번 연속미분가능하고 $\operatorname{lap} u + k^2u = 0$인 함수이다.

1. (**점마다의 조건**) $r \to \infty$일 때
   $$
   \begin{aligned}
   &r^{(n-1)/2}\max_{\lVert x \rVert = r}|\partial_ru(x) - iku(x)| \\
   &\quad \to 0
   \end{aligned}
   $$
   이면 $u$는 방사하는 해이다. 이 가정을 **좀머펠트 방사 조건**(Sommerfeld radiation condition)이라 한다.
2. (**방사하는 해의 예**) 다음은 방사하는 해이고, 방사하는 두 해의 합과 복소수배도 방사하는 해이다.
   - (i) $y \in \mathbb{R}^n$이고 $R_0 = \lVert y \rVert$일 때 $x$에서의 값이 $\Phi_k(x - y)$인 함수와, $(\partial_j\Phi_k)(x - y)$인 함수($j = 1, \dots, n$). $\Phi_k$는 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]이다.
   - (ii) $n = 3$, $R_0 = 0$이고 $l$이 $0$ 이상인 정수, $Y$가 $l$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]일 때 $\mathsf{h}_l(k\lVert x \rVert)\,Y(\hat{x})$. $\mathsf{h}_l$은 [[spherical-hankel-functions|구면 한켈 함수]]이다.
   - (iii) $n = 2$, $R_0 = 0$이고 $l$이 $0$ 이상인 정수일 때 $\operatorname{Hk}_l(k\lVert x \rVert)(\hat{x}_1 + i\hat{x}_2)^l$과 $\operatorname{Hk}_l(k\lVert x \rVert)(\hat{x}_1 - i\hat{x}_2)^l$. $\operatorname{Hk}_l$은 [[hankel-functions|한켈 함수]]이다. $\hat{x} = (\cos\varphi, \sin\varphi)$이면 $(\hat{x}_1 \pm i\hat{x}_2)^l = \exp(\pm il\varphi)$이다.
3. (**방사하지 않는 해**)
   - (i) $u$와 $\overline{u}$가 모두 방사하면 $\int_{\lVert x \rVert = r}|u|^2\,d\sigma \to 0$이다. 따라서 (2)의 (i), (iii)의 함수와, $Y \ne 0$일 때 (ii)의 함수의 켤레는 방사하지 않는다.
   - (ii) $\xi \in \mathbb{R}^n$, $\lVert \xi \rVert = 1$이면 평면파 $\exp(ik\langle x, \xi \rangle)$은 방사하지 않는다.
4. (**크기와 유량**)
   - (i) $F = \int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma$는 $r > R_0$과 상관없는 실수이고, 모든 $r > R_0$에서
     $$
     \begin{aligned}
     &\int_{\lVert x \rVert = r}|\partial_ru - iku|^2\,d\sigma \\
     &\ = \int_{\lVert x \rVert = r}|\partial_ru|^2\,d\sigma \\
     &\qquad + k^2\int_{\lVert x \rVert = r}|u|^2\,d\sigma \\
     &\qquad - 2kF
     \end{aligned}
     $$
     이다.
   - (ii) $u$가 방사하면 $F \ge 0$이고
     $$
     \begin{aligned}
     &\lim_{r \to \infty}\int_{\lVert x \rVert = r}|u|^2\,d\sigma = \frac{F}{k}, \\
     &\lim_{r \to \infty}\int_{\lVert x \rVert = r}|\partial_ru|^2\,d\sigma = kF
     \end{aligned}
     $$
     이다. 특히 $R_1 > R_0$이면 $r \ge R_1$에서 $\int_{\lVert x \rVert = r}|u|^2\,d\sigma$는 유계이다.
:::

:::english
Let $n$ be $2$ or $3$, $k > 0$, $R_0 \ge 0$ and $E = \{x \in \mathbb{R}^n : \lVert x \rVert > R_0\}$. For $x \ne 0$ write $\hat{x} = \lVert x \rVert^{-1}x$ and $\partial_ru(x) = \langle \operatorname{grad} u(x), \hat{x} \rangle$. Integrals over $\lVert x \rVert = r$ are surface integrals over the boundary of $B(0, r)$, taken for real and imaginary parts separately. The time factor is $\exp(-i\sigma t)$.

**Radiation condition.** A twice continuously differentiable $u : E \to \mathbb{C}$ with $\operatorname{lap} u + k^2u = 0$ in $E$ satisfies the **radiation condition**, or is an **outgoing solution**, if
$$
\lim_{r \to \infty}\int_{\lVert x \rVert = r}|\partial_ru - iku|^2\,d\sigma = 0 .
$$
A solution on an open set containing $E$ is called outgoing if its restriction to $E$ is. Replacing $R_0$ by a larger number does not change the meaning. In (1), (3), (4) $u$ is twice continuously differentiable with $\operatorname{lap} u + k^2u = 0$ in $E$.

1. (**Pointwise condition**) If, as $r \to \infty$,
   $$
   \begin{aligned}
   &r^{(n-1)/2}\max_{\lVert x \rVert = r}|\partial_ru(x) - iku(x)| \\
   &\quad \to 0,
   \end{aligned}
   $$
   then $u$ is outgoing. This hypothesis is the **Sommerfeld radiation condition**.
2. (**Examples of outgoing solutions**) The following are outgoing, and sums and complex multiples of outgoing solutions are outgoing.
   - (i) For $y \in \mathbb{R}^n$ and $R_0 = \lVert y \rVert$, the functions with values $\Phi_k(x - y)$ and $(\partial_j\Phi_k)(x - y)$ at $x$ ($j = 1, \dots, n$), where $\Phi_k$ is the fundamental solution of the Helmholtz equation.
   - (ii) For $n = 3$, $R_0 = 0$, an integer $l \ge 0$ and a spherical harmonic $Y$ of degree $l$: $\mathsf{h}_l(k\lVert x \rVert)\,Y(\hat{x})$, with the spherical Hankel function $\mathsf{h}_l$.
   - (iii) For $n = 2$, $R_0 = 0$ and an integer $l \ge 0$: $\operatorname{Hk}_l(k\lVert x \rVert)(\hat{x}_1 + i\hat{x}_2)^l$ and $\operatorname{Hk}_l(k\lVert x \rVert)(\hat{x}_1 - i\hat{x}_2)^l$, with the Hankel function $\operatorname{Hk}_l$. If $\hat{x} = (\cos\varphi, \sin\varphi)$ then $(\hat{x}_1 \pm i\hat{x}_2)^l = \exp(\pm il\varphi)$.
3. (**Solutions that are not outgoing**)
   - (i) If both $u$ and $\overline{u}$ are outgoing, then $\int_{\lVert x \rVert = r}|u|^2\,d\sigma \to 0$. Hence the conjugates of the functions in (2)(i), (iii), and of those in (ii) with $Y \ne 0$, are not outgoing.
   - (ii) For $\xi \in \mathbb{R}^n$ with $\lVert \xi \rVert = 1$ the plane wave $\exp(ik\langle x, \xi \rangle)$ is not outgoing.
4. (**Size and flux**)
   - (i) $F = \int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma$ is a real number independent of $r > R_0$, and for all $r > R_0$
     $$
     \begin{aligned}
     &\int_{\lVert x \rVert = r}|\partial_ru - iku|^2\,d\sigma \\
     &\ = \int_{\lVert x \rVert = r}|\partial_ru|^2\,d\sigma \\
     &\qquad + k^2\int_{\lVert x \rVert = r}|u|^2\,d\sigma \\
     &\qquad - 2kF .
     \end{aligned}
     $$
   - (ii) If $u$ is outgoing, then $F \ge 0$ and
     $$
     \begin{aligned}
     &\lim_{r \to \infty}\int_{\lVert x \rVert = r}|u|^2\,d\sigma = \frac{F}{k}, \\
     &\lim_{r \to \infty}\int_{\lVert x \rVert = r}|\partial_ru|^2\,d\sigma = kF .
     \end{aligned}
     $$
     In particular, if $R_1 > R_0$, then $\int_{\lVert x \rVert = r}|u|^2\,d\sigma$ is bounded for $r \ge R_1$.
:::

## 직관

물체에 소리가 부딪혀 퍼지는 파동을 계산하려면 물체 바깥의 끝없는 공간에서 방정식을 풀어야 합니다. 그런데 벽의 조건만으로는 해가 정해지지 않습니다. 물체에서 나가는 파동에, 먼 데서 모여들어 물체에 부딪히는 파동을 얼마든지 더할 수 있기 때문입니다. 실제로 일어나는 것은 나가는 쪽이므로, 그것을 식으로 골라내는 조건이 필요합니다.

시간 인수가 $\exp(-i\sigma t)$일 때 나가는 파동은 $\exp(ikr)$처럼 떱니다. 이것을 $r$로 미분하면 $ik$가 곱해지고, 들어오는 $\exp(-ikr)$에는 $-ik$가 곱해집니다. 그래서 $\partial_ru - iku$는 나가는 부분을 지우고 들어오는 부분을 두 배로 남기는 체입니다. 이 값이 멀리에서 충분히 작으면 들어오는 부분이 없다고 말할 수 있습니다.

얼마나 작아야 할까요? 나가는 해도 진폭이 $r^{-(n-1)/2}$로 줄어들므로 $\partial_ru - iku \to 0$이라는 말만으로는 들어오는 파동도 막지 못합니다. 구면의 넓이가 $r^{n-1}$로 커지는 것을 함께 셈한 것이 정의의 적분입니다. 적분으로 적어 두면 방향마다의 크기를 몰라도 쓸 수 있고, (4)처럼 에너지의 유량과 곧바로 이어집니다.

(4)는 나가는 해가 멀리에서 가진 크기가 물체를 떠나는 에너지와 같은 것임을 말합니다. 유량 $F$는 어느 구면에서 재도 같으므로, 물체 가까이에서 재어 멀리에서의 크기를 알 수 있습니다.

## 증명

:::idea
모두 $|\partial_ru - iku|^2$을 펼친 식에서 나온다. 예들은 점마다의 조건을 한켈 함수의 극한과 기본해의 멀리에서의 어림으로 확인한다.
:::

:::hint
$|\partial_ru - iku|^2 = |\partial_ru|^2 + k^2|u|^2 - 2k\operatorname{Im}(\overline{u}\,\partial_ru)$이다.
:::

:::hint
$\overline{u}$가 방사한다는 것은 $\int|\partial_ru + iku|^2\,d\sigma \to 0$이라는 말이다.
:::

:::proof
반지름이 $r$인 구면의 넓이는 $n\kappa_nr^{n-1}$이고, 그 위의 적분은 [[spherical-mean-in-rn|구면 위의 평균]]으로 $n\kappa_nr^{n-1}\mathsf{m}$이다([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (4)).

**(1).** $\int_{\lVert x \rVert = r}|\partial_ru - iku|^2\,d\sigma$는 $n\kappa_n\bigl(r^{(n-1)/2}\max_{\lVert x \rVert = r}|\partial_ru - iku|\bigr)^2$ 이하이다.

**(2).** 합은 $|a + b|^2 \le 2|a|^2 + 2|b|^2$에서, 복소수배는 정의에서 바로 나온다.

(i) $\lVert y \rVert \le R$인 $R > 0$을 잡고 $z = x - y$, $r = \lVert x \rVert \ge 2R$로 두자. [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]의 (5)의 (ii)의 둘째 식에 $\hat{x}_j$를 곱해 더하고 첫째 식에 $ik$를 곱해 빼면, $u(x) = \Phi_k(x - y)$에서 $|\partial_ru - iku|$는 $r^{-(n+1)/2}$의 상수배 이하이다. 따라서 (1)의 가정이 성립한다. 다음으로 $u(x) = (\partial_j\Phi_k)(x - y)$라 하자. $\Phi_k$는 매끄러우므로 $\partial_j\Phi_k$도 방정식을 만족한다. 같은 항목의 (5)의 (i)에 의해, $r^{-(n+1)/2}$의 상수배 이하인 오차를 빼면
$$
\begin{aligned}
\partial_ru(x) &= -k^2\langle \hat{x}, \hat{z} \rangle\hat{z}_j\Phi_k(z), \\
iku(x) &= -k^2\hat{z}_j\Phi_k(z)
\end{aligned}
$$
이다. 여기서 $\lVert z \rVert \ge \frac{r}{2}$를 썼다. $1 - \langle \hat{x}, \hat{z} \rangle = \frac{1}{2}\lVert \hat{x} - \hat{z} \rVert^2 \le \frac{2R^2}{r^2}$이고($\lVert \hat{x} - \hat{z} \rVert \le \frac{2R}{r}$이다) $|\Phi_k(z)|$는 $r^{-(n-1)/2}$의 상수배 이하이므로 두 값의 차도 $r^{-(n+1)/2}$의 상수배 이하이다.

(ii)와 (iii) $n = 3$이면 $Y$는 $l$차 [[harmonic-homogeneous-polynomials|조화인 동차다항식]] $H$를 단위구면으로 제한한 것이고 $H(x) = \lVert x \rVert^lY(\hat{x})$이다. $n = 2$이면 $H(x) = (x_1 \pm ix_2)^l$로 둔다. 이때 $\partial_2H = \pm i\,\partial_1H$이므로 $\partial_2\partial_2H = -\partial_1\partial_1H$이고 $\operatorname{lap} H = 0$이다. 어느 경우에나 $H(tx) = t^lH(x)$($t > 0$)를 $t = 1$에서 미분하면 $\sum_{j=1}^{n}x_j\partial_jH = lH$이다. $f(r)$을 $n = 3$이면 $\mathsf{h}_l(kr)$, $n = 2$이면 $\operatorname{Hk}_l(kr)$이라 하고 $g(r) = r^{-l}f(r)$로 두면 문제의 함수는 $u(x) = g(\lVert x \rVert)H(x)$이고
$$
\begin{aligned}
&\operatorname{lap} u \\
&\ = \Bigl(g'' + \frac{n - 1}{r}g'\Bigr)H \\
&\qquad + \frac{2g'}{r}\sum_{j=1}^{n}x_j\partial_jH \\
&\ = \Bigl(g'' + \frac{n - 1 + 2l}{r}g'\Bigr)H \\
&\ = r^{-l}\Bigl(f'' + \frac{n - 1}{r}f' \\
&\qquad\quad - \frac{l(l + n - 2)}{r^2}f\Bigr)H
\end{aligned}
$$
이다. 구면 한켈 함수의 (1)의 (ii)와 [[bessel-differential-equation|베셀 방정식]]에 의해 괄호 안은 $-k^2f$이므로 $\operatorname{lap} u = -k^2u$이다. 또 $|H(\hat{x})|$는 유계이고
$$
\partial_ru - iku = (f'(r) - ikf(r))H(\hat{x})
$$
이다. 구면 한켈 함수의 (1)의 (iv)와 한켈 함수의 (2)의 (i)에 의해 $r^{(n-1)/2}(f'(r) - ikf(r)) \to 0$이므로 (1)의 가정이 성립한다.

**(4)의 (i).** $F$가 $r$와 상관없다는 것은 [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 (2)의 (iii)이다. 복소수 $a$, $b$에서 $|a - ikb|^2 = |a|^2 + k^2|b|^2 - 2\operatorname{Re}(a\,\overline{ikb})$이고 $\operatorname{Re}(-ik\,a\overline{b}) = k\operatorname{Im}(a\overline{b})$이므로, $a = \partial_ru$, $b = u$로 두고 적분하면 된다.

**(4)의 (ii).** $u$가 방사하면 (i)의 왼쪽이 $0$으로 가므로
$$
\int_{\lVert x \rVert = r}\bigl(|\partial_ru|^2 + k^2|u|^2\bigr)\,d\sigma \to 2kF
$$
이고 $F \ge 0$이다. 이 적분을 $A(r)$이라 하면 $A(r) \to 2kF$이므로 큰 $r$에서 $A(r)$은 유계이다. $d = |\partial_ru - iku|$로 쓰면 $\bigl||\partial_ru| - k|u|\bigr| \le d$이므로 모든 $\delta > 0$에서
$$
\begin{aligned}
&\bigl||\partial_ru|^2 - k^2|u|^2\bigr| \\
&\ \le d\,(|\partial_ru| + k|u|) \\
&\ \le \frac{d^2}{2\delta} + \delta\bigl(|\partial_ru|^2 + k^2|u|^2\bigr)
\end{aligned}
$$
이다. 적분하고 $r \to \infty$로 보낸 뒤 $\delta$를 작게 잡으면 $\int(|\partial_ru|^2 - k^2|u|^2)\,d\sigma \to 0$이다. 앞의 극한과 더하고 빼면 두 극한이 나온다. $\int_{\lVert x \rVert = r}|u|^2\,d\sigma$는 $r$의 연속함수이므로(구면 위의 평균의 (5)의 (iv)) 수렴하면 $[R_1, \infty)$에서 유계이다.

**(3)의 (i).** $|\partial_r\overline{u} - ik\overline{u}| = |\partial_ru + iku|$이고
$$
\begin{aligned}
&4k^2|u|^2 \\
&\ = |(\partial_ru + iku) - (\partial_ru - iku)|^2 \\
&\ \le 2|\partial_ru + iku|^2 \\
&\qquad + 2|\partial_ru - iku|^2
\end{aligned}
$$
이므로 첫 말이 나온다. (2)의 함수 $u$는 모두 방사하므로 $\int_{\lVert x \rVert = r}|u|^2\,d\sigma$가 $0$으로 가지 않음을 보이면 된다. 기본해의 (5)의 (ii)에 의해 이 적분의 극한은 $\Phi_k(x - y)$에서는 $n\kappa_n|a_n|^2$이고($a_n$은 거기의 수이다), $(\partial_j\Phi_k)(x - y)$에서는 $\mathsf{m}(\omega_j^2) = \frac{1}{n}$이므로 $\kappa_nk^2|a_n|^2$이다. (ii)에서는 $r^2|\mathsf{h}_l(kr)|^2 \to \frac{1}{k^2}$이므로 $\frac{4\pi}{k^2}\mathsf{m}(Y^2)$이고, $Y \ne 0$이면 양수이다. (iii)에서는 $r|\operatorname{Hk}_l(kr)|^2 \to \frac{2}{\pi k}$이므로 $\frac{4}{k}$이다.

**(3)의 (ii).** $u(x) = \exp(ik\langle x, \xi \rangle)$이면 $\partial_ru - iku = ik(\langle \hat{x}, \xi \rangle - 1)u$이다. $\mathsf{m}(\langle \omega, \xi \rangle) = 0$이고 $\mathsf{m}(\langle \omega, \xi \rangle^2) = \frac{1}{n}$이므로(구면 위의 평균의 (3))
$$
\begin{aligned}
&\int_{\lVert x \rVert = r}|\partial_ru - iku|^2\,d\sigma \\
&\quad = n\kappa_nr^{n-1}k^2\Bigl(1 + \frac{1}{n}\Bigr)
\end{aligned}
$$
이고 이것은 $\infty$로 발산한다.
:::

## 예시와 반례

:::example[점 하나의 원천이 내보내는 양]
$n = 3$이고 $u = \Phi_k$이면 $|u|^2 = \frac{1}{16\pi^2r^2}$이므로 $\int_{\lVert x \rVert = r}|u|^2\,d\sigma = \frac{1}{4\pi}$이고, $\operatorname{Im}(\overline{u}\,\partial_ru) = k|u|^2$이므로 $F = \frac{k}{4\pi}$입니다. (4)의 (ii)의 첫 식과 맞습니다. $|\partial_ru - iku|^2 = \frac{|u|^2}{r^2}$이므로 정의의 적분은 $\frac{1}{4\pi r^2}$이고 $0$으로 갑니다.
:::

:::example[물체에서 나가는 둥근 파동]
반지름이 $a$인 공의 겉면이 모두 같은 박자로 움직여 $\lVert x \rVert = a$에서 $u = 1$이 되게 한다고 합시다. $u(x) = A\frac{\exp(ikr)}{r} + B\frac{\exp(-ikr)}{r}$ 꼴의 해는 $A\exp(ika) + B\exp(-ika) = a$만 만족하면 되므로 한없이 많습니다. 방사 조건을 주면 $B = 0$이고
$$
u(x) = \frac{a}{r}\exp(ik(r - a))
$$
하나가 남습니다. 공의 겉면에서 거리 $r - a$만큼 떨어진 곳의 위상이 그 거리만큼 늦은 파동입니다.
:::

:::example[한 차원의 방사 조건]
$n = 1$에서는 $u'' + k^2u = 0$의 해가 $A\exp(ikx) + B\exp(-ikx)$뿐입니다. 오른쪽 끝에서 $u' - iku = -2ikB\exp(-ikx)$가 $0$으로 가면 $B = 0$이므로, 오른쪽에서의 방사 조건은 극한을 말할 것 없이 등식 $u' = iku$입니다. 왼쪽 끝에서는 나가는 쪽이 반대이므로 $u' = -iku$입니다. 극한이 필요한 것은 두 차원부터입니다.
:::

:::counterexample[넓이를 셈하지 않은 조건]
$n = 3$에서 $u = \overline{\Phi_k}$이면 $\partial_ru - iku = \bigl(-2ik - \frac{1}{r}\bigr)u$이고 이 값은 모든 방향에서 $0$으로 갑니다. 그러나 정의의 적분은 $\frac{4k^2}{4\pi} = \frac{k^2}{\pi}$로 가므로 방사하지 않습니다. $\partial_ru - iku \to 0$이라고만 적으면 들어오는 파동을 막지 못합니다.
:::

:::counterexample[정상파]
$n = 3$에서 $\frac{\sin(kr)}{r}$은 $\mathbb{R}^3$ 전체에서 해이고 실수값이므로 $F = 0$입니다. 방사한다면 (4)의 (ii)에 의해 $\int_{\lVert x \rVert = r}|u|^2\,d\sigma = 4\pi\sin^2(kr)$이 $0$으로 가야 하는데 그렇지 않습니다. 나가는 파동과 들어오는 파동이 같은 크기로 섞여 있습니다.
:::

## 확인 질문

:::check[시간 인수를 $\exp(i\sigma t)$로 적는 책의 방사 조건은 어떻게 생겼나요?]
진폭이 켤레로 바뀌므로 $\partial_ru + iku$가 작아진다는 조건이 됩니다. 기본해도 $\frac{\exp(-ikr)}{4\pi r}$로 적습니다.
:::

:::check[실수값 해 $u$가 방사하면 멀리에서 어떻게 되나요?]
$u = \overline{u}$이므로 (3)의 (i)에 의해 $\int_{\lVert x \rVert = r}|u|^2\,d\sigma \to 0$입니다. $F = 0$이라는 것과 (4)의 (ii)로도 나옵니다.
:::
