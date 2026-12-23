---
title: 단사인 정칙함수의 상의 넓이
title_en: Area of the Image Under an Injective Holomorphic Function
aliases: [상의 넓이, 정칙함수와 넓이, 복소평면의 부분집합의 넓이, area of a holomorphic image, area formula for power series]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단사인 정칙함수는 넓이를 미분계수의 절댓값의 제곱만큼 늘린다. 그래서 닫힌 원판의 상의 넓이는 멱급수의 계수로 적을 수 있고, 단순극을 갖는 함수가 고리를 보낸 상의 넓이는 계수로 아래에서 누를 수 있다. 열린 원판의 상은 닫힌 원판을 넓혀 가며 다룬다."
requires: [plane-and-complex-plane, jordan-measurable-set, integral-over-a-jordan-measurable-set, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, compact-subsets-of-complex-plane, complex-derivative, holomorphic-functions-have-power-series, sum-of-a-series, finite-sum-of-reals, one-sided-limit, definition-of-pi, addition-law-of-complex-exponential, area-of-a-disc, holomorphic-functions-preserve-angles, volume-under-linear-map, injective-holomorphic-function, change-of-variables-theorem, continuously-differentiable-map, chain-rule-for-total-derivative, jacobian-matrix, determinant-of-product, polar-form, change-of-variables-with-degenerate-boundary, riemann-integral-on-a-box-in-low-dimensions, fubini-theorem-on-a-rectangle, fourier-coefficients, holomorphic-derivatives-and-cauchy-estimates, laurent-expansion-on-punctured-disk, path-in-the-complex-plane, path-integral, parseval-theorem, weierstrass-m-test, termwise-continuity-and-integration, bessel-inequality, comparison-test, limits-of-monotone-functions, inner-and-outer-approximation-by-boxes, elementary-biholomorphic-maps]
proof: full
sources:
  - ref: qu-univalent-functions
    loc: "Theorem 2.1.2 (Littlewood's theorem) 의 증명 (p.22–23)"
    checked: original
    note: "p.23 에서 출처는 단엽함수 h 가 원판 |z| < r 을 보낸 상의 넓이를 |h′|² 의 이중적분으로 적고 π Σ n|c_n|²r^{2n} 을 얻는다. 이 항목의 (3)의 s = 0 인 경우와 (4)가 그 계산이다. 상이 조르당 가측이라는 것, 극좌표의 변수 바꾸기, 급수와 적분의 순서는 이 항목이 증명에 적는다."
  - ref: lebl-guide-complex-analysis
    loc: "2.2.3 소절 Inverse function theorem and automorphisms (p.36)"
    checked: original
    note: "출처는 코시–리만 방정식으로 실함수로 본 전미분의 행렬식이 |f′(z)|² 임을 계산한다. 이 항목은 그 사실을 '정칙함수와 각' 항목의 (6)으로 인용해 넓이를 셈한다."
  - ref: fornaess-complex-dynamics
    loc: "Theorem 2.2 (Koebe distortion theorem) 의 증명 (p.10)"
    checked: original
    note: "출처는 단사인 정칙함수 f 의 실함수로서의 야코비안이 |f′(z)|² 이라는 것을 들어, 단위 원판에서 |f′|² 의 적분을 상 f(Δ) 의 넓이로 바꾸어 쓴다. (2)가 콤팩트 집합에서 하는 말과 같은 쓰임이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$를 $\mathbb{C}$로 옮기는 사상 $\varpi$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 조르당 가측 집합 위의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], $\mathbb{C}$의 콤팩트 부분집합은 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 멱급수 전개의 계수는 [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (1)의 것이다. 급수의 합은 [[sum-of-a-series]], 유한 합은 [[finite-sum-of-reals]], 왼쪽 극한 $\lim_{r \to R^-}$는 [[one-sided-limit|한쪽 극한]]의 것이다. $\pi$는 [[definition-of-pi|원주율]], $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 것이다.

**넓이.** $A \subseteq \mathbb{C}$라 하자. $\varpi^{-1}(A) = \{x \in \mathbb{R}^2 : \varpi(x) \in A\}$가 조르당 가측일 때 $A$의 **넓이가 있다**고 하고, $0$ 이상인 실수
$$
\mathsf{a}(A) = \operatorname{vol}(\varpi^{-1}(A))
$$
를 $A$의 **넓이**(area)라 한다. 그렇지 않으면 $\mathsf{a}(A)$를 쓰지 않는다.

$0 \le s < r$인 실수와 복소수 $p$에 대하여 $K_{s,r}(p) = \{z \in \mathbb{C} : s \le |z - p| \le r\}$로 쓴다. $K_{0,r}(p) = C(p, r)$이다. 이 기호는 이 항목과 이것을 인용하는 곳에서만 쓴다.

다음이 성립한다. (2)–(4)와 (6)에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $f : G \to \mathbb{C}$는 단사인 정칙함수이다.

1. (넓이의 성질)
   - (i) $A \subseteq B \subseteq \mathbb{C}$이고 두 집합의 넓이가 있으면 $\mathsf{a}(A) \le \mathsf{a}(B)$이다.
   - (ii) $r > 0$이면 $B(p, r)$와 $C(p, r)$는 넓이가 있고 둘 다 $\pi r^2$이다.
   - (iii) $\alpha$, $\beta$, $\gamma$가 복소수이고 $T(z) = \alpha z + \beta\overline{z} + \gamma$라 하자. $A$의 넓이가 있으면 $T(A)$의 넓이가 있고 $\mathsf{a}(T(A)) = \bigl||\alpha|^2 - |\beta|^2\bigr|\,\mathsf{a}(A)$이다.
2. (**콤팩트 집합의 상**) $S \subseteq G$가 $\mathbb{C}$의 콤팩트 부분집합이고 넓이가 있으면, $f(S)$의 넓이가 있고
   $$
   \mathsf{a}(f(S)) = \int_{\varpi^{-1}(S)} |f'(\varpi(x))|^2\,dx
   $$
   이다.
3. (**고리와 원판의 상**) $0 \le s < r$이고 $K_{s,r}(p) \subseteq G$이면 $f(K_{s,r}(p))$의 넓이가 있고
   $$
   \begin{aligned}
   &\mathsf{a}\bigl(f(K_{s,r}(p))\bigr) \\
   &= \int_s^r \Bigl(\int_0^{2\pi} \\
   &\qquad |f'(p + te^{i\theta})|^2\,t\,d\theta\Bigr)dt
   \end{aligned}
   $$
   이다. 여기서 $e^{i\theta}$는 $\exp(i\theta)$를 줄여 쓴 것이다.
4. (**멱급수의 계수로**) $R > 0$, $B(p, R) \subseteq G$이고 $(c_n)_{n \ge 0}$이 $f$의 중심이 $p$인 멱급수 전개의 계수라 하자. $0 < r < R$이면 오른쪽의 급수는 수렴하고
   $$
   \mathsf{a}(f(C(p, r))) = \pi\sum_{n=1}^{\infty} n|c_n|^2 r^{2n}
   $$
   이다.
5. (**단순극이 있을 때**) $R > 0$, $\lambda \in \mathbb{C}$이고, $h : B(p, R) \to \mathbb{C}$가 정칙함수이며 그 중심이 $p$인 멱급수 전개의 계수가 $(c_n)_{n \ge 0}$이라 하자. $z$에서의 값이
   $$
   g(z) = \frac{\lambda}{z - p} + h(z)
   $$
   인 함수 $g : B(p, R) - \{p\} \to \mathbb{C}$가 단사라 하자. $0 < s < r < R$이면 $g(K_{s,r}(p))$의 넓이가 있고, 모든 자연수 $N$에서
   $$
   \begin{aligned}
   &\mathsf{a}\bigl(g(K_{s,r}(p))\bigr) \\
   &\ge \pi|\lambda|^2(s^{-2} - r^{-2}) \\
   &\quad + \pi\sum_{n=1}^{N} n|c_n|^2(r^{2n} - s^{2n})
   \end{aligned}
   $$
   이다.
6. (**열린 원판의 상**) (4)의 가정에서 $0 < r < R$인 $r$에서의 값이 $E(r) = \mathsf{a}(f(C(p, r)))$인 실함수 $E$를 생각하자. $E$는 순증가이다.
   - (i) $E$의 값 전체의 집합이 위로 유계인 것은 정확히 $n$번째 항이 $n|c_n|^2R^{2n}$인 급수가 수렴할 때이다. 이때
     $$
     \begin{aligned}
     &\lim_{r \to R^-} E(r) \\
     &\quad = \pi\sum_{n=1}^{\infty} n|c_n|^2R^{2n}
     \end{aligned}
     $$
     이고, 이 수는 $E$의 값 전체의 집합의 상한이다.
   - (ii) $f(B(p, R))$의 넓이가 있으면 (i)의 급수는 수렴하고 $\mathsf{a}(f(B(p, R)))$는 (i)의 수와 같다.
:::

:::english
Let $\varpi : \mathbb{R}^2 \to \mathbb{C}$, $\varpi(x) = x_1 + x_2 i$. A set $A \subseteq \mathbb{C}$ **has an area** if $\varpi^{-1}(A)$ is Jordan measurable, and then $\mathsf{a}(A) = \operatorname{vol}(\varpi^{-1}(A))$. For $0 \le s < r$ write $K_{s,r}(p) = \{z : s \le |z - p| \le r\}$, so $K_{0,r}(p) = C(p, r)$. In (2)–(4) and (6), $G \subseteq \mathbb{C}$ is open and $f : G \to \mathbb{C}$ is holomorphic and injective.

1. (i) If $A \subseteq B$ both have areas, then $\mathsf{a}(A) \le \mathsf{a}(B)$. (ii) $B(p, r)$ and $C(p, r)$ have area $\pi r^2$ for $r > 0$. (iii) If $T(z) = \alpha z + \beta\overline{z} + \gamma$ and $A$ has an area, then $T(A)$ has area $\bigl||\alpha|^2 - |\beta|^2\bigr|\,\mathsf{a}(A)$.
2. If $S \subseteq G$ is compact and has an area, then $f(S)$ has area $\int_{\varpi^{-1}(S)} |f'(\varpi(x))|^2\,dx$.
3. If $0 \le s < r$ and $K_{s,r}(p) \subseteq G$, then $f(K_{s,r}(p))$ has an area, equal to $\int_s^r \bigl(\int_0^{2\pi} |f'(p + te^{i\theta})|^2\,t\,d\theta\bigr)dt$.
4. If $B(p, R) \subseteq G$ and $f(z) = \sum_{n \ge 0} c_n(z - p)^n$ there, then for $0 < r < R$ the series converges and $\mathsf{a}(f(C(p, r))) = \pi\sum_{n=1}^{\infty} n|c_n|^2r^{2n}$.
5. Let $h : B(p, R) \to \mathbb{C}$ be holomorphic with coefficients $(c_n)$ at $p$ and let $g(z) = \lambda/(z - p) + h(z)$ be injective on $B(p, R) - \{p\}$. For $0 < s < r < R$ the set $g(K_{s,r}(p))$ has an area, and for every $N \ge 1$ it is at least
   $$
   \begin{aligned}
   &\pi|\lambda|^2(s^{-2} - r^{-2}) \\
   &\quad + \pi\sum_{n=1}^{N} n|c_n|^2(r^{2n} - s^{2n}).
   \end{aligned}
   $$
6. In the situation of (4) let $E(r) = \mathsf{a}(f(C(p, r)))$ for $0 < r < R$. Then $E$ is strictly increasing. (i) $E$ is bounded above exactly when $\sum n|c_n|^2R^{2n}$ converges, and then $\lim_{r \to R^-} E(r) = \sup E = \pi\sum_{n=1}^{\infty} n|c_n|^2R^{2n}$. (ii) If $f(B(p, R))$ has an area, then the series converges and $\mathsf{a}(f(B(p, R)))$ equals this number.
:::

## 직관

정칙함수는 한 점 $z$ 가까이에서 $f'(z)$를 곱하는 것처럼 움직입니다. 복소수를 곱하는 것은 길이를 $|f'(z)|$배 하고 돌리는 일이므로, 작은 조각의 넓이는 $|f'(z)|^2$배쯤 됩니다. 함수가 단사이면 서로 다른 조각의 상이 겹치지 않으니, 이 배율을 모두 더한 것이 상의 넓이입니다. (2)가 이 말입니다.

원 위에서 $|f'|^2$을 더할 때는 멱급수를 씁니다. $f'(p + te^{i\theta})$를 $\theta$의 함수로 보면 $e^{in\theta}$들을 계수를 붙여 더한 것이고, $|f'|^2$을 한 바퀴 더하면 서로 다른 $n$의 항이 섞인 곱은 사라집니다. 그래서 계수마다의 제곱만 남습니다. 푸리에 급수에서 본 파스발 등식입니다.

(5)에는 등식 대신 부등식을 적습니다. 음의 거듭제곱의 항 하나와 양의 거듭제곱의 항 $N$개만 남기고 나머지는 버립니다. 넓이의 아래쪽 어림만 있어도 계수를 위에서 누르는 데 쓸 수 있습니다.

열린 원판의 상은 유계가 아닐 수도 있고, 유계여도 넓이가 있는지를 따로 물어야 합니다. 그래서 (6)은 닫힌 원판의 상의 넓이가 어디까지 커지는지를 먼저 말하고, 넓이가 있다는 것을 알 때에만 열린 원판의 상의 넓이를 말합니다.

## 증명

:::idea
(2)는 변수 바꾸기 정리에 $\det = |f'|^2$을 넣은 것이다. (3)은 극좌표의 직사각형 $[s, r] \times [0, 2\pi]$에서 고리의 상으로 가는 사상 하나를 만들어, 경계에서는 단사가 아니어도 되는 변수 바꾸기를 한 번에 쓴다. (4)와 (5)는 안쪽 적분에 파스발 등식과 베셀 부등식을 쓴다.
:::

:::hint
$\theta$에서의 값이 $f'(p + te^{i\theta})$인 $2\pi$-주기함수의 $n$번째 푸리에 계수는 $n \ge 0$일 때 $(n + 1)c_{n+1}t^n$이다.
:::

:::hint
(6)의 (ii)에서는 상 $f(B(p, R))$ 안에 작은 닫힌 상자들의 유한 합집합을 넣는다. 그 합집합은 콤팩트이므로 어떤 $r < R$의 $f(C(p, r))$ 안에 든다.
:::

:::proof
**(1).** (i)은 $\varpi^{-1}(A) \subseteq \varpi^{-1}(B)$와 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (6)이다.

(ii) $\varpi$는 거리를 보존하는 전단사이므로([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)) $\varpi^{-1}(C(p, r))$와 $\varpi^{-1}(B(p, r))$는 중심이 $\varpi^{-1}(p)$이고 반지름이 $r$인 $\mathbb{R}^2$의 닫힌 공과 열린 공이다. [[area-of-a-disc|원판의 넓이]]의 (1)과 (3)이 결론을 준다.

(iii) $z$에서의 값이 $\alpha z + \beta\overline{z}$인 함수를 $T_0$이라 하고 $L = \varpi^{-1} \circ T_0 \circ \varpi$로 두자. ℝ² 와 ℂ, 직각 회전의 (2)에 의해 $L$은 선형사상이고, $\varpi^{-1} \circ T \circ \varpi$의 $x$에서의 값은 $Lx + \varpi^{-1}(\gamma)$이다. 선형사상 $L$의 모든 점에서의 전미분은 $L$이므로, [[holomorphic-functions-preserve-angles|정칙함수와 각]]의 (3)의 (i)을 $T_0$에 쓰면 $\det[L] = |\alpha|^2 - |\beta|^2$이다. $\varpi^{-1}(T(A))$는 $\varpi^{-1}(A)$를 이 아핀 사상으로 보낸 상이므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)가 결론을 준다.

**(2).** $U = \varpi^{-1}(G)$와 $F = \varpi^{-1} \circ f \circ \varpi : U \to \mathbb{R}^2$를 생각하자. $U$는 열린집합이고, 정칙함수와 각의 (6)에 의해 $F$는 연속미분가능하며 $\det[DF(x)] = |f'(\varpi(x))|^2$이다. $f$가 단사이므로 $F$도 단사이고, [[injective-holomorphic-function|단사인 정칙함수]]의 (1)에 의해 $f'$은 어디에서도 $0$이 아니므로 $DF(x)$는 늘 가역이다. $\varpi$는 위상동형사상이므로 $\varpi^{-1}(S)$는 $U$에 포함되는 콤팩트 집합이고, 가정에 의해 조르당 가측이다. $F(\varpi^{-1}(S)) = \varpi^{-1}(f(S))$이므로 [[change-of-variables-theorem|변수 바꾸기 정리]]의 (2)에 의해 $\varpi^{-1}(f(S))$는 조르당 가측이고 부피는 $\int_{\varpi^{-1}(S)} |f'(\varpi(x))|^2\,dx$이다.

**(3).** $U$와 $F$는 (2)의 증명의 것이다. $t \in \mathbb{R}^2$에서의 값이
$$
Q(t) = \varpi^{-1}(p) + t_1(\cos t_2, \sin t_2)
$$
인 사상 $Q : \mathbb{R}^2 \to \mathbb{R}^2$는 성분의 편도함수가 모두 연속이므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 연속미분가능하다. $\varpi(Q(t)) = p + t_1\exp(it_2)$이고
$$
\begin{aligned}
\det[DQ(t)] &= \cos t_2 \cdot t_1\cos t_2 \\
&\quad - (-t_1\sin t_2)\sin t_2 \\
&= t_1
\end{aligned}
$$
이다. $W = \{t \in \mathbb{R}^2 : Q(t) \in U\}$는 열린집합이고, $t \in W$에서의 값이 $F(Q(t))$인 사상을 $\Phi : W \to \mathbb{R}^2$라 하자. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (3)에 의해 $[D\Phi(t)] = [DF(Q(t))][DQ(t)]$이고 오른쪽의 성분은 $t$에 대해 연속이다. [[jacobian-matrix|야코비 행렬]]의 성분은 편도함수이므로 $\Phi$는 연속미분가능하고, [[determinant-of-product|곱의 행렬식]]에 의해
$$
\begin{aligned}
&\det[D\Phi(t)] \\
&\quad = |f'(p + t_1\exp(it_2))|^2\,t_1
\end{aligned}
$$
이다.

닫힌 상자 $T = \{t \in \mathbb{R}^2 : s \le t_1 \le r,\ 0 \le t_2 \le 2\pi\}$는 비퇴화이고, $t \in T$이면 $|\varpi(Q(t)) - p| = t_1$이므로 $\varpi(Q(t)) \in K_{s,r}(p) \subseteq G$이다. 따라서 $T \subseteq W$이다. 거꾸로 $z \in K_{s,r}(p)$이고 $z \ne p$이면 [[polar-form|극형식과 편각]]의 (1)에 의해 $z - p = |z - p|\exp(i\theta)$인 $\theta \in [0, 2\pi)$가 있다. $z = p$이면 $s = 0$이고 $z = \varpi(Q(0, 0))$이다. 곧 $\varpi(Q(T)) = K_{s,r}(p)$이고
$$
\Phi(T) = \varpi^{-1}\bigl(f(K_{s,r}(p))\bigr)
$$
이다. $\operatorname{Int} T$의 점에서는 $0 \le s < t_1$이고 $0 < t_2 < 2\pi$이다. 극형식과 편각의 (3)에 의해 $\varpi \circ Q$는 $\operatorname{Int} T$에서 단사이고, $f$도 단사이므로 $\Phi$는 $\operatorname{Int} T$에서 단사이다. 또 $f'$이 어디에서도 $0$이 아니므로 $\operatorname{Int} T$에서 $\det[D\Phi(t)] > 0$이다.

그러므로 [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (ii)에 의해 $\Phi(T)$는 조르당 가측이고
$$
\begin{aligned}
&\mathsf{a}\bigl(f(K_{s,r}(p))\bigr) \\
&\quad = \int_T |f'(p + t_1\exp(it_2))|^2\,t_1\,dt
\end{aligned}
$$
이다. 피적분함수는 연속이므로, [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (2)로 $[s, r] \times [0, 2\pi]$ 위의 적분으로 옮긴 뒤 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)를 쓰면 (3)의 식이 된다.

**(가) 원 위의 푸리에 계수.** $h : B(p, R) \to \mathbb{C}$를 정칙함수, $(c_n)_{n \ge 0}$을 그 중심이 $p$인 멱급수 전개의 계수라 하고 $0 < t < R$이라 하자. $\theta$에서의 값이 $h'(p + te^{i\theta})$인 함수 $H_t : \mathbb{R} \to \mathbb{C}$는 연속이고 $2\pi$-주기이다. 그 [[fourier-coefficients|푸리에 계수]]가
$$
\widehat{H_t}(n) = \begin{cases} (n + 1)c_{n+1}t^n & (n \ge 0) \\ 0 & (n < 0) \end{cases}
$$
임을 보이자. $h'$은 정칙함수이다([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)). 같은 항목의 (2)에 의해 $h'$의 중심이 $p$인 멱급수 전개의 $n$번째 계수는 $h^{(n+1)}(p)/n! = (n + 1)c_{n+1}$이다. 따라서 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (5)에 의해, $h'$을 $B(p, R) - \{p\}$로 제한한 함수의 $p$에서의 로랑 계수 가운데 $(z - p)^n$의 것은 $n \ge 0$이면 $(n + 1)c_{n+1}$이고 $n < 0$이면 $0$이다. 그 항목의 (1)의 공식에 의해 이 계수는 모든 정수 $n$에서
$$
\begin{aligned}
&\frac{1}{2\pi i}\int_{\gamma_{p,t}} h'(z)(z - p)^{-n-1}\,dz \\
&= \frac{1}{2\pi}\int_0^{2\pi} h'(p + te^{i\theta})\,t^{-n}e^{-in\theta}\,d\theta \\
&= t^{-n}\,\widehat{H_t}(n)
\end{aligned}
$$
이다. 여기서 $\gamma_{p,t}$는 $\theta$에서의 값이 $p + te^{i\theta}$인 원 경로이고 그 도함수의 값은 $ite^{i\theta}$이다([[path-in-the-complex-plane|경로]]의 (3), [[path-integral|경로 적분]]). 마지막 등호는 푸리에 계수의 (1)이다. 따라서 주장이 성립한다.

**(4).** (가)를 $h = f|_{B(p, R)}$로 쓴다. $0 < t < R$이면 [[parseval-theorem|파스발 정리(푸리에 급수)]]의 (1)에 의해, $n$번째 항이 $n^2|c_n|^2t^{2n-2}$인 급수는 수렴하고
$$
\begin{aligned}
&\frac{1}{2\pi}\int_0^{2\pi} |f'(p + te^{i\theta})|^2\,d\theta \\
&\quad = \sum_{n=1}^{\infty} n^2|c_n|^2t^{2n-2}
\end{aligned}
$$
이다. $t = 0$이면 왼쪽은 $|f'(p)|^2 = |c_1|^2$이고 오른쪽도 첫 항만 남으므로($t^0 = 1$) 같은 식이 성립한다.

$0 < r < R$이라 하자. $t \in [0, r]$에서 $u_n(t) = 2\pi n^2|c_n|^2t^{2n-1}$로 두면 $u_n$은 연속이고 $0 \le u_n(t) \le u_n(r)$이다. 위의 등식을 $t = r$로 쓰고 $2\pi r$을 곱하면 $(u_n(r))$의 급수는 수렴한다. [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (2)에 의해 $(u_n)$의 함수항 급수는 $[0, r]$ 위에서 고르게 수렴하고, 그 합은 $t$에서 $\int_0^{2\pi} |f'(p + te^{i\theta})|^2\,t\,d\theta$이다. (3)을 $s = 0$으로 쓰고 [[termwise-continuity-and-integration|고르게 수렴하는 함수항 급수의 연속과 적분]]의 (3)을 쓰면
$$
\begin{aligned}
\mathsf{a}(f(C(p, r))) &= \sum_{n=1}^{\infty} \int_0^r u_n(t)\,dt \\
&= \sum_{n=1}^{\infty} \pi n|c_n|^2r^{2n}
\end{aligned}
$$
이다.

**(5).** $B(p, R) - \{p\}$는 열린집합이고 그 위에서 $g$는 정칙함수이며
$$
g'(z) = -\frac{\lambda}{(z - p)^2} + h'(z)
$$
이다. $0 < t < R$일 때 $\theta$에서의 값이 $g'(p + te^{i\theta})$인 함수의 값은 $H_t(\theta) - \lambda t^{-2}e^{-2i\theta}$이다. (가)와 푸리에 계수의 (2), (6)에 의해 그 $-2$번째 계수는 $-\lambda t^{-2}$이고 $n \ge 0$에서 $n$번째 계수는 $(n + 1)c_{n+1}t^n$이다. 자연수 $N$에 대하여 [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 (1)을 $-(N + 2)$부터 $N + 2$까지의 합에 쓰고 $0$ 이상인 항 가운데 일부만 남기면
$$
\begin{aligned}
&\frac{1}{2\pi}\int_0^{2\pi} |g'(p + te^{i\theta})|^2\,d\theta \\
&\quad \ge |\lambda|^2t^{-4} + \sum_{n=1}^{N} n^2|c_n|^2t^{2n-2}
\end{aligned}
$$
이다. 양쪽에 $2\pi t$를 곱하고 $s$부터 $r$까지 적분한다. $K_{s,r}(p) \subseteq B(p, R) - \{p\}$이므로 왼쪽은 (3)을 $g$에 쓴 $\mathsf{a}(g(K_{s,r}(p)))$이고,
$$
\begin{aligned}
\int_s^r 2\pi t^{-3}\,dt &= \pi(s^{-2} - r^{-2}), \\
\int_s^r 2\pi n^2t^{2n-1}\,dt &= \pi n(r^{2n} - s^{2n})
\end{aligned}
$$
이므로 (5)의 부등식을 얻는다.

**(6).** $f$가 단사이므로 $c_1 = f'(p) \ne 0$이다. $0 < r_1 < r_2 < R$이면 (4)의 두 급수를 항마다 견주어 $E(r_2) - E(r_1) \ge \pi|c_1|^2(r_2^2 - r_1^2) > 0$이다. 따라서 $E$는 순증가이다.

(i) 급수가 수렴하고 그 합이 $\sigma$라 하자. $r < R$이면 $n|c_n|^2r^{2n} \le n|c_n|^2R^{2n}$이므로 $E(r) \le \pi\sigma$이고, $E$의 값은 위로 유계이다. 거꾸로 실수 $M$이 모든 $r$에서 $E(r) \le M$을 만족한다고 하자. 자연수 $N$을 고정하면 $0 < r < R$에서
$$
\pi\sum_{n=1}^{N} n|c_n|^2r^{2n} \le E(r) \le M
$$
이다. 왼쪽은 $r$의 연속함수이므로 $r = R$에서도 $M$ 이하이다. 곧 (i)의 급수의 부분합은 모두 $M/\pi$ 이하이고 항은 $0$ 이상이므로, [[comparison-test|비교 판정법]]의 (1)에 의해 급수는 수렴하고 그 합 $\sigma$는 $\pi\sigma \le M$을 만족한다. 두 가지를 합치면 $\pi\sigma$는 $E$의 값 전체의 집합의 상한이다. $E$가 단조증가이므로 [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (1)의 (i)에 의해 $\lim_{r \to R^-} E(r)$는 그 상한이다.

(ii) $A = f(B(p, R))$, $S = \varpi^{-1}(A)$로 두자. $0 < r < R$이면 (1)의 (i)에 의해 $E(r) \le \mathsf{a}(A)$이므로 (i)의 급수는 수렴하고, 그 합 $\sigma$에 대하여 $\pi\sigma \le \mathsf{a}(A)$이다. 거꾸로 $\varepsilon > 0$이라 하자. $S \subseteq P$인 비퇴화 닫힌 상자 $P$를 잡으면 지시함수 $\chi_S$의 $P$ 위의 적분이 $\operatorname{vol}(S)$이므로, $L(\mathbf{P}, \chi_S|_P) > \operatorname{vol}(S) - \varepsilon$인 $P$의 분할 $\mathbf{P}$가 있다. $\mathbf{P}$의 작은 상자 가운데 $S$에 포함되는 것들의 합집합을 $D$라 하면, [[inner-and-outer-approximation-by-boxes|상자들로 안팎에서 어림하기]]의 (2)에 의해 $D \subseteq S$이고 $D$는 조르당 가측이며 $\operatorname{vol}(D) = L(\mathbf{P}, \chi_S|_P)$이다.

$D$는 유한 개의 닫힌 상자의 합집합이므로 콤팩트이고, $\varpi(D)$는 $A$에 포함되는 콤팩트 집합이다. 단사인 정칙함수의 (2)의 (ii)에 의해 $f|_{B(p, R)}$의 역함수는 연속이므로, 그 역함수로 $\varpi(D)$를 보낸 상 $D'$은 $B(p, R)$에 포함되는 콤팩트 집합이다. $D' \ne \emptyset$이면 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)에 의해 $|z - p|$는 $D'$에서 최댓값을 갖고 그것은 $R$보다 작다. 따라서 $D' = \emptyset$인 경우까지 합쳐, $D' \subseteq C(p, r)$이고 $0 < r < R$인 $r$이 있다. 그러면 $\varpi(D) \subseteq f(C(p, r))$이고
$$
\mathsf{a}(A) - \varepsilon < \operatorname{vol}(D) \le E(r) \le \pi\sigma
$$
이다. 이것이 모든 양수 $\varepsilon$에서 성립하므로 $\mathsf{a}(A) \le \pi\sigma$이다.
:::

## 예시와 반례

:::example[쾨베 함수가 보낸 원판]
[[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 쾨베 함수 $\mathsf{k}(z) = z/(1 - z)^2$은 $\mathbb{D}$에서 단사이고 중심이 $0$인 멱급수 전개의 계수는 $c_n = n$입니다. (4)에 의해 $\mathsf{a}(\mathsf{k}(C(0, r))) = \pi\sum_{n=1}^{\infty} n^3r^{2n}$입니다. $|x| < 1$에서 $\sum_{n=1}^{\infty} n^3x^n = x(1 + 4x + x^2)/(1 - x)^4$이므로 $r = 1/2$이면 넓이는
$$
\pi \cdot \frac{\frac14\left(1 + 1 + \frac1{16}\right)}{\left(\frac34\right)^4} = \frac{44\pi}{27}
$$
입니다. $C(0, 1/2)$ 자신의 넓이 $\pi/4$의 여섯 배가 넘습니다. $n$번째 항이 $n^3$인 급수는 발산하므로 (6)의 (i)에 의해 $E$의 값은 위로 유계가 아닙니다.
:::

:::example[닫힌 원판을 넓혀 갈 때의 극한]
$f(z) = z + z^2/2$는 $\mathbb{D}$에서 단사입니다. $f(z) = f(w)$이면 $(z - w)\bigl(1 + (z + w)/2\bigr) = 0$인데 $|z + w| < 2$라 둘째 인수는 $0$이 아니기 때문입니다. $c_1 = 1$, $c_2 = 1/2$이고 나머지는 $0$이므로 $E(r) = \pi(r^2 + r^4/2)$이고, (6)의 (i)의 극한은 $3\pi/2$입니다.
:::

:::example[$1/z$가 보낸 고리]
(5)를 $p = 0$, $\lambda = 1$, $h = 0$으로 쓰면 $g(z) = 1/z$가 $K_{s,r}(0)$을 보낸 상의 넓이는 $\pi(s^{-2} - r^{-2})$ 이상입니다. 상은 $1/r \le |w| \le 1/s$인 고리이고 넓이는 큰 원판에서 작은 원판을 뺀 $\pi s^{-2} - \pi r^{-2}$이므로, 이 경우에는 등호가 성립합니다.
:::

:::counterexample[단사가 아닌 $z^2$]
$f(z) = z^2$은 $\mathbb{D}$에서 단사가 아닙니다. $0 < r < 1$일 때 $C(0, r)$의 상은 $C(0, r^2)$이라 넓이가 $\pi r^4$인데, (4)의 오른쪽에 $c_2 = 1$을 넣으면 $2\pi r^4$이 나옵니다. $0$이 아닌 값마다 두 번씩 덮으므로 넓이를 두 번 셈한 것입니다.
:::

## 확인 질문

:::check[$0 < r < 1$일 때 $f(z) = z/(1 - z)$가 $C(0, r)$를 보낸 상의 넓이는 얼마입니까?]
$f(z) = -1 + 1/(1 - z)$는 $\mathbb{D}$에서 단사이고 모든 자연수 $n$에서 $c_n = 1$입니다. (4)에 의해 $\pi\sum_{n=1}^{\infty} nr^{2n} = \pi r^2/(1 - r^2)^2$입니다. 반지름이 $r/(1 - r^2)$인 원판의 넓이와 같은 값입니다.
:::

:::check[$f$가 $B(p, R)$에서 단사인 정칙함수이고 $0 < r < R$일 때, $f(C(p, r))$의 넓이가 $\pi|f'(p)|^2r^2$보다 작을 수 있습니까?]
없습니다. (4)의 급수는 항이 모두 $0$ 이상이고 첫 항이 $|c_1|^2r^2 = |f'(p)|^2r^2$입니다. 두 값이 같은 것은 $n \ge 2$인 $c_n$이 모두 $0$일 때, 곧 $B(p, R)$에서 $f$가 일차함수일 때입니다.
:::

:::check[(3)에서 $s = 0$이면 극좌표의 사상이 $t_1 = 0$인 변 전체를 한 점으로 보냅니다. 왜 괜찮습니까?]
그 변은 상자 $T$의 경계에 있습니다. 증명에서 쓴 변수 바꾸기는 $\operatorname{Int} T$에서 단사이고 행렬식이 $0$이 아닌 것만 요구합니다.
:::
