---
title: 교대 정리
title_en: The Alternation Theorem
aliases: [교대점, 체비쇼프의 교대 정리, 최량 근사의 유일성, 등진동 정리, alternation theorem, equioscillation theorem, alternation points, uniqueness of best approximation]
kind: theorem
field: numerical-analysis
msc: ["41A50", "41A52", "41A10"]
level: undergrad
summary: 차수가 n 이하인 다항함수가 연속함수의 최량 근사인 것은 정확히 오차가 가장 큰 크기를 부호를 번갈아 가며 n + 2 개의 점에서 이룰 때이다. 이것으로 최량 근사가 하나뿐임을 보이고, 최고차계수가 1 인 다항함수 가운데 가장 작은 것이 체비쇼프 다항식을 줄인 것뿐임을 얻는다.
requires: [best-uniform-approximation, minimality-of-chebyshev-polynomials, chebyshev-polynomials, interpolation-error-formula, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, roots-of-polynomial-function, finite-sums-of-functions, finite-product-of-reals, space-of-bounded-functions-is-banach, continuous-on-closed-interval-is-uniformly-continuous, uniform-partition, partition-of-an-interval, extreme-value-theorem, interior-extremum, higher-derivative, maximum-of-finite-set, increasing-listing-of-finite-set, finite-preimages-lemma, interval, absolute-value]
proof: full
sources:
  - ref: rubin-chebyshev-polynomials
    loc: "2.2 Orthogonality and alternation, Theorem 2.6 과 그 앞의 글 (p.10–11); Theorem 2.2 (p.5)"
    checked: original
    note: "Theorem 2.6 은 콤팩트 집합 E ⊂ ℝ 과 무게 w 에서 최고차계수가 1 인 n 차 다항식 T 가 가장 작은 것과 같을 필요충분조건으로 n + 1 개의 교대점을 말한다. 무게가 1 이고 E 가 닫힌구간이면 (1)을 f = tⁿ, 𝒫_{n−1} 에 쓴 것이다. 출처의 ⇒ 의 증명은 앞의 제곱평균 극값 정리(Theorem 2.4)에서 나오고, 이 항목은 구간을 잘게 나누는 논법으로 아무 연속함수에서 보인다. ⇐ 는 차의 근을 세는 같은 길이다. p.10 은 이 성질을 제대로 다룬 첫 사람으로 1902 년의 키르히베르거를, 완전한 증명을 처음 낸 사람으로 보렐을 든다. p.11 은 이 정리로 [−1, 1] 에서 (4)의 다항식을 얻고, 유일성은 Theorem 2.2 이다. 출처는 무게가 E 의 서로 다른 점 n + 1 개 이상에서 양수일 것을 가정하는데, 반례 '구간이 아닌 집합에서 점이 모자랄 때'가 이 종류의 가정이 빠진 경우이다."
  - ref: sachdeva-vishnoi-approximation-theory
    loc: "2.1 Uniform Approximations, p.6; 2.2 Chebyshev Polynomials, Theorem 2.6 (p.7)"
    checked: original
    note: "p.6 이 [−1, 1] 에서 (1)을 말로 적고 ⇐ 쪽만 드라발레푸생의 정리로 보인다. 출처의 문장은 'exactly at d + 2 points' 이지만 교대점이 아닌 곳에서도 오차가 최대일 수 있다. (2)의 유일성은 p.6 에 보렐의 것이라고만 적혀 있다. p.7 의 Theorem 2.6 은 (4)의 [−1, 1] 에서의 오차의 값이고, 가장 가까운 다항식이 하나뿐이라는 말은 없다."
  - ref: vaes-numerical-analysis
    loc: "Interpolation at Chebyshev nodes, notes/mainmatter/interpolation_approximation.typ:534–566; Discussion and bibliography, 같은 파일:1499–1504"
    checked: original
    note: "출처는 이 정리를 'equioscillation theorem' 이라 부르고 증명 없이 체비쇼프 다항식을 이끌어 내는 데 쓴다."
  - ref: mathlib4-numerical-analysis
    loc: "leadingCoeff_eq_iff_of_forall_abs_le_one, Mathlib/Analysis/SpecialFunctions/Trigonometric/Chebyshev/Extremal.lean:221"
    checked: original
    note: "n ≥ 2 일 때 [−1, 1] 에서 절댓값이 1 이하인 n 차 이하의 다항식의 최고차계수가 2 의 n − 1 제곱인 것은 정확히 체비쇼프 다항식일 때라는 꼴로 (4)의 마지막 문장이 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathcal{P}_n$은 [[polynomial-function|다항함수]]의 것이고, $\lVert \cdot \rVert_\infty$, $f - p$, $E_n(f)$와 최량 근사는 [[best-uniform-approximation|고른 노름의 최량 근사]]의 것이다. $a < b$는 실수, $f : [a, b] \to \mathbb{R}$는 연속함수, $n \ge 0$은 정수이다.

**교대점.** $p \in \mathcal{P}_n$이고 $E = \lVert f - p \rVert_\infty$라 하자. $a \le x_0 < x_1 < \cdots < x_{n+1} \le b$인 $n + 2$개의 점이 $f - p$의 **교대점**(alternation points)이라는 것은 정확히, $\sigma \in \{1, -1\}$이 있어 $0 \le j \le n + 1$인 모든 정수 $j$에서
$$
f(x_j) - p(x_j) = \sigma(-1)^jE
$$
일 때이다.

다음이 성립한다.

1. (**교대 정리**, alternation theorem) $p \in \mathcal{P}_n$이 $\mathcal{P}_n$에서의 $f$의 최량 근사인 것은 정확히 $f - p$의 교대점 $x_0 < \cdots < x_{n+1}$이 있을 때이다.
2. (유일) $\mathcal{P}_n$에서의 $f$의 최량 근사는 정확히 하나이다.
3. (끝점이 교대점인 경우) $f$가 $n + 1$번 미분가능하고, $a < x < b$인 모든 $x$에서 $f^{(n+1)}(x) > 0$이거나 $a < x < b$인 모든 $x$에서 $f^{(n+1)}(x) < 0$이라 하자. $p$가 $\mathcal{P}_n$에서의 $f$의 최량 근사이면 $|f(x) - p(x)| = E_n(f)$인 $x \in [a, b]$는 정확히 $n + 2$개이고, $a$와 $b$가 거기에 든다. 이 $n + 2$개가 $f - p$의 하나뿐인 교대점이다.
4. (거듭제곱의 최량 근사) $\psi(x) = \dfrac{2x - a - b}{b - a}$라 하고, $x$에서의 값이 $2\bigl(\tfrac{b-a}{4}\bigr)^{n+1}\operatorname{Cheb}_{n+1}(\psi(x))$인 함수를 $M_{n+1}$이라 하자. $M_{n+1}$은 [[minimality-of-chebyshev-polynomials|체비쇼프 다항식의 극값 성질]]의 (2)의 다항함수이다. $f$가 $t^{n+1}$의 $[a, b]$로의 제한이면 $\mathcal{P}_n$에서의 $f$의 최량 근사는 $t^{n+1} - M_{n+1}$이고 $E_n(f) = 2\bigl(\tfrac{b-a}{4}\bigr)^{n+1}$이다. 따라서 $q$가 차수가 $n + 1$이고 최고차계수가 $1$인 다항함수이며
   $$
   \max_{a \le x \le b}|q(x)| = 2\Bigl(\frac{b-a}{4}\Bigr)^{n+1}
   $$
   이면 $q = M_{n+1}$이다. $[a, b] = [-1, 1]$이면 $M_{n+1} = 2^{-n}\operatorname{Cheb}_{n+1}$이다.
:::

:::english
$\mathcal{P}_n$ is that of the entry on polynomial functions, and $\lVert \cdot \rVert_\infty$, $f - p$, $E_n(f)$ and best approximations are those of the entry on best uniform approximation. Let $a < b$ be real numbers, $f : [a, b] \to \mathbb{R}$ a continuous function, and $n \ge 0$ an integer.

**Alternation points.** Let $p \in \mathcal{P}_n$ and $E = \lVert f - p \rVert_\infty$. The $n + 2$ points $a \le x_0 < x_1 < \cdots < x_{n+1} \le b$ are **alternation points** of $f - p$ exactly when there is $\sigma \in \{1, -1\}$ such that for all integers $0 \le j \le n + 1$
$$
f(x_j) - p(x_j) = \sigma(-1)^jE.
$$

The following hold.

1. (**Alternation theorem**) An element $p \in \mathcal{P}_n$ is a best approximation of $f$ in $\mathcal{P}_n$ exactly when there are alternation points $x_0 < \cdots < x_{n+1}$ of $f - p$.
2. (Uniqueness) There is exactly one best approximation of $f$ in $\mathcal{P}_n$.
3. (When the endpoints are alternation points) Let $f$ be $n + 1$ times differentiable, and suppose that $f^{(n+1)}(x) > 0$ for all $x$ with $a < x < b$ or that $f^{(n+1)}(x) < 0$ for all $x$ with $a < x < b$. If $p$ is a best approximation of $f$ in $\mathcal{P}_n$, then there are exactly $n + 2$ points $x \in [a, b]$ with $|f(x) - p(x)| = E_n(f)$, and $a$ and $b$ are among them. These $n + 2$ points are the only alternation points of $f - p$.
4. (Best approximation of a power) Put $\psi(x) = \dfrac{2x - a - b}{b - a}$ and let $M_{n+1}$ be the function whose value at $x$ is $2\bigl(\tfrac{b-a}{4}\bigr)^{n+1}\operatorname{Cheb}_{n+1}(\psi(x))$. It is the polynomial function of (2) of the entry on extremal properties of Chebyshev polynomials. If $f$ is the restriction of $t^{n+1}$ to $[a, b]$, then the best approximation of $f$ in $\mathcal{P}_n$ is $t^{n+1} - M_{n+1}$, and $E_n(f) = 2\bigl(\tfrac{b-a}{4}\bigr)^{n+1}$. Hence if $q$ is a polynomial function of degree $n + 1$ with leading coefficient $1$ and
   $$
   \max_{a \le x \le b}|q(x)| = 2\Bigl(\frac{b-a}{4}\Bigr)^{n+1},
   $$
   then $q = M_{n+1}$. If $[a, b] = [-1, 1]$, then $M_{n+1} = 2^{-n}\operatorname{Cheb}_{n+1}$.
:::

## 직관

오차 $e = f - p$의 그래프가 $E$와 $-E$ 사이에 있다고 합시다. $p$를 고쳐 오차를 줄이려면 $e$가 $E$에 닿는 곳에서는 $p$를 올리고 $-E$에 닿는 곳에서는 내려야 합니다. 올릴 곳과 내릴 곳이 번갈아 $m + 1$묶음이면, 묶음 사이마다 한 번씩 부호를 바꾸는 다항함수, 곧 차수가 $m$인 다항함수를 더해 주면 됩니다.

$m \le n$이면 그런 다항함수가 $\mathcal{P}_n$에 있으므로 $p$는 가장 좋은 것이 아닙니다. 묶음이 $n + 2$개 이상이면 부호를 $n + 1$번 바꿔야 하는데 $\mathcal{P}_n$의 원소는 근이 $n$개를 넘지 못해 그렇게 할 수 없습니다. 교대 정리는 이 두 경우의 경계가 정확히 $n + 2$라는 말입니다.

유일성은 평균을 내면 나옵니다. 가장 좋은 것이 둘이면 그 평균도 가장 좋고, 평균의 오차가 최대인 점에서는 두 오차가 모두 최대여야 합니다. 그런 점이 $n + 2$개이면 두 다항함수는 같습니다.

## 증명

:::idea
⇐ 방향은 드라발레푸생의 정리이다. ⇒ 방향은 구간을 잘게 나누어 $|e| = E$인 점이 있는 작은 구간들을 부호가 같은 묶음으로 묶고, 묶음이 적으면 묶음 사이에서만 부호를 바꾸는 다항함수를 조금 더해 오차를 줄인다.
:::

:::hint
작은 구간의 길이를 어떻게 잡으면 $e = E$인 점과 $e = -E$인 점이 한 작은 구간에 함께 들지 않게 할 수 있는가?
:::

:::hint
묶음 사이의 점 $z_1 < \cdots < z_m$을 잡고 $(z_1 - x) \cdots (z_m - x)$의 부호를 묶음마다 말해 보라.
:::

:::hint
(3)에서 $a < x < b$인 점에서 $|e|$가 최대이면 $e'(x)$는 얼마인가? 그런 점이 $n + 1$개 있으면 롤의 정리를 몇 번 쓸 수 있는가?
:::

:::proof
$e = f - p$, $E = \lVert e \rVert_\infty$로 둔다. $e$는 연속함수이고 $|e(x)| = E$인 $x \in [a, b]$가 있다([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (5)(i)).

**(1)의 ⇐.** 교대점 $x_0 < \cdots < x_{n+1}$이 있다고 하자. $E = 0$이면 $0 \le E_n(f) \le E = 0$이므로 $p$는 최량 근사이다. $E > 0$이면 $e(x_j)$는 모두 $0$이 아니고 부호가 번갈으며 절댓값이 $E$이므로, 고른 노름의 최량 근사의 (3)에 의해 $E \le E_n(f)$이다. $E_n(f) \le E$는 하한의 정의이므로 $E = E_n(f)$이다.

**(1)의 ⇒.** $p$가 최량 근사라 하자. $E = 0$이면 $e$는 모든 점에서 $0$이므로 $x_j = a + j(b - a)/(n + 1)$이 교대점이다. 이제 $E > 0$이라 하자.

*작은 구간.* [[continuous-on-closed-interval-is-uniformly-continuous|닫힌구간 위의 연속함수는 고르게 연속이다]]의 (1)에 의해 $\delta > 0$이 있어 $|x - y| < \delta$인 $[a, b]$의 모든 $x$, $y$에서 $|e(x) - e(y)| < E/2$이다. [[uniform-partition|균등 분할]]의 (2)에 의해 $(b - a)/N < \delta$인 자연수 $N$이 있다. $N$등분 균등 분할의 점을 $u_0 < u_1 < \cdots < u_N$, $i$번째 작은 구간을 $I_i = [u_{i-1}, u_i]$라 하자. $s \in \{1, -1\}$에 대하여 $e(x) = sE$인 $x \in I_i$가 있으면 $I_i$를 부호가 $s$인 구간이라 하자. 이때 $I_i$의 모든 $y$에서 $|e(y) - sE| < E/2$이므로
$$
s\,e(y) > E/2 \qquad (y \in I_i)
$$
이다. 따라서 부호가 $1$이면서 $-1$인 $I_i$는 없고, 부호가 $1$인 구간과 $-1$인 구간은 끝점도 함께 갖지 않는다. $|e(x)| = E$인 점이 있고 작은 구간들이 $[a, b]$를 덮으므로 부호를 갖는 구간이 적어도 하나 있다.

*묶음.* 부호를 갖는 구간의 번호를 크기순으로 $i_1 < i_2 < \cdots < i_r$라 하고($r \ge 1$) $I_{i_k}$의 부호를 $s_k$라 하자. $2 \le k \le r$이고 $s_k \ne s_{k-1}$인 $k$ 전체를 크기순으로 $k_1 < \cdots < k_m$이라 하고($m \ge 0$), $k_0 = 1$, $k_{m+1} = r + 1$, $\sigma = s_1$로 두자. 부호는 $k_1, \dots, k_m$에서만 바뀌므로 $0 \le l \le m$과 $k_l \le k < k_{l+1}$에서 $s_k = \sigma(-1)^l$이다.

*$m \ge n + 1$인 경우.* $0 \le l \le n + 1$인 $l$마다 $I_{i_{k_l}}$에 $e(x) = \sigma(-1)^lE$인 점 $x$가 있다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해 그런 점의 열 $x_0, \dots, x_{n+1}$이 있다. $i_{k_l} < i_{k_{l+1}}$이므로 $x_l \le u_{i_{k_l}} \le x_{l+1}$이고, $e(x_l) = -e(x_{l+1}) \ne 0$이므로 $x_l \ne x_{l+1}$이다. 그러므로 $x_0 < \cdots < x_{n+1}$이고 이것이 교대점이다.

*$m \le n$인 경우는 없다.* $m \le n$이라 가정하고 $p$보다 나은 다항함수를 만든다. $1 \le l \le m$이라 하자. $I_{i_{k_l - 1}}$과 $I_{i_{k_l}}$은 부호가 달라 함께 갖는 점이 없으므로 앞 구간의 오른쪽 끝 $R_l$은 뒤 구간의 왼쪽 끝 $L_l$보다 작다. $z_l = \tfrac{1}{2}(R_l + L_l)$로 두면 $R_l < z_l < L_l$이다. $k < k_l$인 $I_{i_k}$의 점은 모두 $R_l$ 이하이고 $k \ge k_l$인 $I_{i_k}$의 점은 모두 $L_l$ 이상이다. 특히 $1 \le l < m$이면 $k_l \le k_{l+1} - 1$이므로 $z_l < L_l < R_{l+1} < z_{l+1}$이다. 실수 $x$에서의 값이
$$
q(x) = \sigma(z_1 - x) \cdots (z_m - x)
$$
인 함수 $q$를 생각하자. $m = 0$이면 $q$는 값이 $\sigma$인 상수함수이다. 어느 경우이든 $q \in \mathcal{P}_m \subseteq \mathcal{P}_n$이다([[product-of-polynomial-functions|다항함수의 곱]]의 (5)). $x \in I_{i_k}$이고 $k_l \le k < k_{l+1}$이면 $z_1, \dots, z_l$은 $x$보다 작고 $z_{l+1}, \dots, z_m$은 $x$보다 크다. 그러므로 $q(x)$는 $0$이 아니고 부호가 $\sigma(-1)^l = s_k$이다. 곧
$$
s_k\,q(x) > 0 \qquad (x \in I_{i_k})
$$
이다. 부호를 갖지 않는 작은 구간이 있으면 그 구간마다 $|e|$의 최댓값은 $E$보다 작고, 이 유한 개의 최댓값 가운데 가장 큰 것을 $E'$이라 하자. 그런 구간이 없으면 $E' = 0$으로 둔다. 어느 경우이든 $0 \le E' < E$이다. $q$는 $I_{i_1}$에서 $0$이 아니므로 $K = \lVert q \rVert_\infty > 0$이다. 이제
$$
\lambda = \frac{\min\{E - E',\ E/2\}}{2K}
$$
로 두면 $\lambda > 0$이고 $[a, b]$의 모든 $x$에서 $|\lambda q(x)| \le \lambda K$이다. $x \in [a, b]$라 하자.

- $x$가 부호를 갖는 $I_{i_k}$에 들면 $s_k\,e(x) > E/2$이고 $0 < s_k\,\lambda q(x) \le \lambda K \le E/4$이다. 따라서 $s_k\bigl(e(x) - \lambda q(x)\bigr) > 0$이고
  $$
  \begin{aligned}
  &|e(x) - \lambda q(x)| \\
  &\quad = s_k\,e(x) - s_k\,\lambda q(x) \\
  &\quad < s_k\,e(x) \le E
  \end{aligned}
  $$
  이다.
- $x$가 부호를 갖는 구간에 들지 않으면 부호를 갖지 않는 구간에 들고
  $$
  \begin{aligned}
  &|e(x) - \lambda q(x)| \\
  &\quad \le E' + \lambda K \\
  &\quad \le E' + \tfrac{1}{2}(E - E') < E
  \end{aligned}
  $$
  이다.

$|e - \lambda q|$는 $[a, b]$의 어느 점에서 최댓값을 가지므로 $\lVert e - \lambda q \rVert_\infty < E$이다. 그런데 $e - \lambda q = f - (p + \lambda q)$이고 $p + \lambda q \in \mathcal{P}_n$이므로 $E = E_n(f)$와 어긋난다. 따라서 $m \ge n + 1$이고 교대점이 있다.

**(2).** 최량 근사는 고른 노름의 최량 근사의 (1)에 의해 있다. $p$, $q$가 둘 다 최량 근사이고 $E = E_n(f)$라 하자. $r = \tfrac{1}{2}(p + q) \in \mathcal{P}_n$에서
$$
\begin{aligned}
&\lVert f - r \rVert_\infty \\
&\quad \le \tfrac{1}{2}\lVert f - p \rVert_\infty + \tfrac{1}{2}\lVert f - q \rVert_\infty \\
&\quad = E
\end{aligned}
$$
이므로 $r$도 최량 근사이다. (1)에 의해 $f - r$의 교대점 $x_0 < \cdots < x_{n+1}$과 $\sigma$가 있다. $0 \le j \le n + 1$인 $j$마다
$$
\begin{aligned}
2E &= \sigma(-1)^j\bigl(f(x_j) - p(x_j)\bigr) \\
&\quad + \sigma(-1)^j\bigl(f(x_j) - q(x_j)\bigr)
\end{aligned}
$$
이고 오른쪽의 두 수는 모두 $E$ 이하이므로 둘 다 $E$이다. 그러므로 $p(x_j) = q(x_j)$이다. 서로 다른 점 $n + 2$개에서 값이 같은 $\mathcal{P}_n$의 두 원소는 [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (3)에 의해 같다.

**(3).** $p$를 최량 근사, $e = f - p$, $E = E_n(f)$라 하고 $A = \{x \in [a, b] : |e(x)| = E\}$로 두자. $a < x < b$이고 $x \in A$이면 $e$는 $x$에서 최댓값 $E$나 최솟값 $-E$를 가지므로 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1)과 (3)에 의해 $e'(x) = 0$이다.

$a < x < b$인 $A$의 원소가 $n + 1$개 이상 있다고 가정하자. [[higher-derivative|고계 도함수]]의 (5), (6)과 (8)(ii)에 의해 $e$는 $n + 1$번 미분가능하고 $e^{(n+1)} = f^{(n+1)}$이며, 같은 항목의 (4)에 의해 $e'$은 $n$번 미분가능하고 $(e')^{(n)} = e^{(n+1)}$이다. $e'$은 $a$와 $b$ 사이의 서로 다른 점 $n + 1$개에서 $0$이다. $n = 0$이면 그 점에서 $f'$이 $0$이다. $n \ge 1$이면 [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (1)을 $\varphi = e'$, $m = n$에 써서 $f^{(n+1)}(\xi) = 0$이고 $a < \xi < b$인 $\xi$를 얻는다. 어느 쪽이든 $f^{(n+1)}$에 관한 가정과 어긋난다.

따라서 $a < x < b$인 $A$의 원소는 많아야 $n$개이고, $a$와 $b$를 더해도 $A$의 원소는 많아야 $n + 2$개이다. 한편 (1)의 교대점 $n + 2$개는 모두 $A$에 든다. 그러므로 $A$는 이 $n + 2$개로 이루어지고 $a$와 $b$를 모두 품는다. 교대점은 모두 $A$의 원소를 크기순으로 늘어놓은 것이므로 하나뿐이다.

**(4).** $D = 2\bigl(\tfrac{b-a}{4}\bigr)^{n+1}$로 두자. $p \in \mathcal{P}_n$이면 $t^{n+1} - p$는 차수가 $n + 1$이고 최고차계수가 $1$이므로 체비쇼프 다항식의 극값 성질의 (2)에 의해 $\lVert f - p \rVert_\infty \ge D$이다. 같은 (2)에 의해 $M_{n+1}$은 차수가 $n + 1$, 최고차계수가 $1$이고 $[a, b]$에서 절댓값의 최댓값이 $D$이다. 두 함수의 $t^{n+1}$의 계수가 모두 $1$이므로 $p_* = t^{n+1} - M_{n+1}$은 $\mathcal{P}_n$에 들고 $\lVert f - p_* \rVert_\infty = D$이다. 그러므로 $E_n(f) = D$이고 $p_*$는 최량 근사이며, (2)에 의해 하나뿐이다. $q$가 마지막 문장과 같으면 $t^{n+1} - q \in \mathcal{P}_n$도 오차가 $D$인 최량 근사이므로 $t^{n+1} - q = t^{n+1} - M_{n+1}$이다. $[a, b] = [-1, 1]$이면 $\psi(x) = x$이고 $2 \cdot (1/2)^{n+1} = 2^{-n}$이다.
:::

## 예시와 반례

:::example[교대점으로 최량 근사 알아보기]
$[0, 1]$에서 $f(x) = x^3$, $n = 1$이라 합시다. $p(x) = x - \delta$ 꼴에서 찾아보면 $e(x) = x^3 - x + \delta$이고 $e(0) = e(1) = \delta$입니다. $e'(x) = 3x^2 - 1$은 $x = 1/\sqrt{3}$에서 $0$이고 $e(1/\sqrt{3}) = \delta - \tfrac{2}{3\sqrt{3}}$은 $[0, 1]$에서의 최솟값입니다. $\delta = \tfrac{1}{3\sqrt{3}}$로 두면 $0$, $1/\sqrt{3}$, $1$이 교대점이 되므로 (1)에 의해 $x - \tfrac{1}{3\sqrt{3}}$이 $\mathcal{P}_1$에서의 최량 근사이고 $E_1(f) = \tfrac{1}{3\sqrt{3}}$입니다. 약 $0.192$입니다.
:::

:::example[오차가 최대인 점이 더 많은 함수]
$[0, 2\pi]$에서 $f(x) = \cos x$, $n = 0$이라 합시다. $p = o$의 오차는 $0$, $\pi$, $2\pi$에서 $1$, $-1$, $1$입니다. 교대점은 두 개면 되므로 $o$가 최량 근사이고 $E_0(f) = 1$입니다. $|e| = 1$인 점은 세 개이고, 교대점은 $0 < \pi$로도 $\pi < 2\pi$로도 잡을 수 있습니다. $f'(x) = -\sin x$가 $0$과 $2\pi$ 사이에서 부호를 바꾸므로 (3)의 가정이 깨집니다.
:::

:::counterexample[점의 개수가 하나 모자란 경우]
$[-1, 1]$에서 $f(x) = x$, $n = 1$, $p = o$라 합시다. 오차는 $-1$에서 $-1$, $1$에서 $1$로 크기가 같고 부호가 다릅니다. 그러나 점이 두 개뿐이고 $n + 2 = 3$개가 아닙니다. 실제로 $f$는 $\mathcal{P}_1$의 원소의 제한이므로 $E_1(f) = 0$이고 $o$는 최량 근사가 아닙니다.
:::

:::counterexample[구간이 아닌 집합에서 점이 모자랄 때]
최량 근사가 하나뿐이라는 (2)를 점 두 개짜리 집합 $\{0, 1\}$에 그대로 옮길 수는 없습니다. $\{0, 1\}$에서 모두 $0$인 함수를 $\mathcal{P}_2$로 어림하면 $o$도 $t^2 - t$도 오차가 $0$입니다. 증명은 서로 다른 점 $n + 2$개를 쓰므로 점이 그만큼 있어야 합니다.
:::

## 확인 질문

:::check[상수로 어림할 때의 교대점]
$n = 0$이면 (1)은 고른 노름의 최량 근사의 (6)과 어떻게 이어지나요?

교대점은 두 점 $x_0 < x_1$이고 한 점에서 $f - c = E$, 다른 점에서 $f - c = -E$입니다. $f$의 최댓값 $M$과 최솟값 $m$에서 $M - c = E$, $m - c = -E$이므로 $c = \tfrac{1}{2}(M + m)$, $E = \tfrac{1}{2}(M - m)$입니다. $f$가 상수함수이면 $E = 0$이고 아무 두 점이나 교대점입니다.
:::

:::check[한 차수 올려도 그대로인 경우]
$p \in \mathcal{P}_n$에서 $f - p$가 $E = \lVert f - p \rVert_\infty$를 부호를 번갈아 $n + 3$개의 점에서 이루면 $E_{n+1}(f)$는 얼마인가요?

$p \in \mathcal{P}_{n+1}$이고 $\mathcal{P}_{n+1}$에서 필요한 교대점의 개수는 $n + 3$입니다. (1)에 의해 $p$는 $\mathcal{P}_{n+1}$에서도 최량 근사이므로 $E_{n+1}(f) = E_n(f) = E$입니다.
:::

:::check[묶음이 하나뿐일 때]
증명에서 $m = 0$이면 어떤 다항함수를 더하나요? $f(x) = x^2$, $[0, 1]$, $n = 0$, $p = o$로 말해 보세요.

$e(x) = x^2$이고 $E = 1$은 $x = 1$에서만 이루어지므로 부호를 갖는 구간의 부호는 모두 $1$입니다. $q$는 값이 $1$인 상수함수이고, $p$를 $\lambda$만큼 올리면 오차의 최댓값이 $1$보다 작아집니다. 가장 좋은 것은 $\tfrac{1}{2}$까지 올린 것입니다.
:::
