---
title: 조화함수의 제거가능 특이점
title_en: Removable Singularities of Harmonic Functions
aliases: [한 점을 뺀 열린집합 위의 조화함수, 조화함수의 한 점으로의 연장, 구멍 뚫린 원판의 디리클레 문제, removable singularity of a harmonic function, Dirichlet problem on a punctured disc]
kind: theorem
field: partial-differential-equations
msc: ["31A05", "31A20", "35J05"]
level: undergrad
summary: "한 점을 뺀 열린집합에서 조화인 함수가 그 점 가까이에서 로그보다 느리게 커지면, 특히 유계이면, 그 점까지 조화함수로 넓혀진다. 그래서 원판의 중심에서도 값을 정해 주는 디리클레 문제는 그 값이 경계값의 평균일 때만 풀린다. 두 동심원 사이에서 상수 경계값을 갖는 해를 로그로 적어 안쪽 원이 작아질 때의 모습을 본다."
requires: [set-operations, real-function-space, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-ball-is-open, open-set-in-metric-space, interior-and-closure, boundary, continuous-map, continuity-in-metric-spaces, compact-metric-closed-and-bounded, heine-borel-in-rn, natural-logarithm, laws-of-logarithm, riemann-integral, partial-derivative, second-partial-derivatives, orthogonal-matrix, mean-value-property-of-harmonic-functions, harmonic-function-in-rn, maximum-principle-on-a-compact-set, dirichlet-problem-on-a-disc, converse-of-mean-value-property, liouville-theorem-for-harmonic-functions]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Layer Potentials 절, potential.tex:305–405 (한 점에서의 제거가능 특이점에 관한 보조정리)"
    checked: original
    note: "출처는 ℝⁿ 의 열린집합에서 한 점을 뺀 곳에서 조화인 함수의 절댓값이, n > 2 이면 ‖x − p‖^{2−n} 보다, n = 2 이면 ln(‖x − p‖^{−1}) 보다 작은 차수이면 그 점까지 조화함수로 넓혀진다는 것을 증명한다. n = 2 인 경우가 (1)이다. 증명도 같은 길이다. 공의 디리클레 문제의 해를 빼고, ε 을 곱한 ln 항을 더 빼어 공에서 작은 공을 뺀 집합에서 최대 원리를 쓴다. 작은 공 위에서 디리클레 문제의 해 w 를 누를 때 출처는 |w| 의 최솟값 m 을 써서 −m 을 더하지만, 필요한 것은 |w| 의 최댓값이다. 이 항목은 |h| ≤ B 인 B 를 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2.1소절 The Dirichlet problem in a disc and the Poisson kernel, Exercise 7.2.8 (p.176); 7.2.2소절 Mean-value property, Exercise 7.2.13 (p.178); 7.3.1소절 Isolated singularities, Theorem 7.3.1 (pp.183–184), Theorem 7.3.2 (Bôcher) (pp.184–185), Exercise 7.3.2 (p.185)"
    checked: original
    note: "Exercise 7.2.8 은 원환의 두 원 위에서 값이 상수 a 와 b 인 디리클레 문제를 풀게 하며 (4)가 그 답이다. Exercise 7.2.13 은 열린집합에서 연속이고 한 점을 뺀 곳에서 조화인 함수가 그 점에서도 조화임을 보이게 하며 (2)와 같다. Theorem 7.3.1 은 f(z)/log|z − p| 의 극한이 0 이면 p 까지 조화함수로 넓혀진다는 것이고 (1)과 같은 진술이다. 증명도 디리클레 문제의 해를 빼고 최대 원리로 로그의 배수와 견주는 같은 길이다. 그 앞의 글은 log|z| 를 넓혀지지 않는 함수의 예로 들며, 반례 '로그는 한 점으로 넓혀지지 않는다'의 함수이다. Theorem 7.3.2 는 0 이상인 조화함수가 조화함수에서 log|z − p| 의 0 이상인 상수배를 뺀 것이라는 정리로, 확인 질문 '(1)의 가정을 \"p 가까이에서 0 이상\"으로 바꾸면 결론이 성립하는가?'와 닿아 있다. Exercise 7.3.2 는 중심을 뺀 원판에서 디리클레 문제가 풀리지 않을 수 있음을 보이게 하고, 반례 '원판의 중심에서 다른 값을 요구하는 문제'가 그 예이다."
  - ref: trench-differential-equations-bvp
    loc: "Laplace's Equation in Polar Coordinates 절, 식 (12.4.5), Example 12.4.2, Exercise 12.4.1, book/chapters/12/12.4.tex:66–80, 173–228, 312–319"
    checked: original
    note: "극좌표에서 변수를 나누어 푼 해 가운데 각에 따르지 않는 것이 c₂ + c₁ ln r 이고, (4)의 해가 이 꼴이다. Example 12.4.2 는 안쪽 원의 값이 0 인 문제의 형식해를 구하고, 그 상수항의 함수 ln(r/ρ₀)/ln(ρ/ρ₀) 는 (4)의 식에서 a = 0, b = 1 인 것이다. Exercise 12.4.1 은 두 동심원 사이에서 안쪽 원의 값이 각의 함수이고 바깥 원의 값이 0 인 문제의 급수 해를 묻는다."
  - ref: beck-first-course-complex-analysis
    loc: "Harmonic Functions 장의 연습문제, source/exercises-chap6.ptx:52–80, 110–152"
    checked: original
    note: "ln(x² + y²) 이 원점을 뺀 평면에서 조화라는 것과, 원점까지의 거리에만 따르는 함수가 언제 조화인지를 묻는 연습문제이다. 반례 '로그는 한 점으로 넓혀지지 않는다'의 함수와 (4)의 해가 이런 함수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]], 디리클레 문제는 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]], 자연로그는 [[natural-logarithm|자연로그]]의 것이다. $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]이다. $U$는 $\mathbb{R}^2$의 열린집합이고 $p \in U$이다.

1. (제거가능 특이점) $u$가 $U - \{p\}$ 위의 조화함수이고, 모든 양수 $\varepsilon$에 대하여 $0 < s < 1$이고 $B(p, s) \subseteq U$인 $s$가 있어 $0 < \lVert x - p \rVert < s$인 모든 점 $x$에서
   $$
   |u(x)| \le \varepsilon\ln\frac{1}{\lVert x - p \rVert}
   $$
   이라 하자. 그러면 $U - \{p\}$에서 $v = u$인 $U$ 위의 조화함수 $v$가 정확히 하나 있다. 특히 $p$를 중심으로 하는 어떤 열린 공에서 $p$를 뺀 집합 위에서 $u$가 유계이면 이 가정이 성립한다.
2. (연속인 함수) $v : U \to \mathbb{R}$가 연속이고 $U - \{p\}$에서 조화이면 $v$는 $U$ 위의 조화함수이다.
3. (중심에서도 값을 정해 준 문제) $R$는 양수이고 $S = \{y : \lVert y - p \rVert = R\}$이며 $\varphi : S \to \mathbb{R}$는 연속이고 $\gamma$는 실수라 하자. 연속함수 $v : C(p, R) \to \mathbb{R}$로서 $B(p, R) - \{p\}$에서 조화이고 $S$에서 $v = \varphi$이며 $v(p) = \gamma$인 것이 있는 것은 정확히
   $$
   \begin{aligned}
   \gamma &= \frac{1}{2\pi}\int_{-\pi}^{\pi}\varphi(p_1 + R\cos t, \\
   &\qquad\qquad p_2 + R\sin t)\,dt
   \end{aligned}
   $$
   일 때이다.
4. (두 동심원 사이) $0 < r_1 < r_2$이고 $a$, $b$는 실수이며 $K = \{x : r_1 \le \lVert x - p \rVert \le r_2\}$라 하자. $K$에서 연속이고 $\operatorname{Int} K$에서 조화이며, $\lVert x - p \rVert = r_1$이면 값이 $a$이고 $\lVert x - p \rVert = r_2$이면 값이 $b$인 함수는 정확히 하나 있고
   $$
   \begin{aligned}
   u(x) &= a + (b - a) \\
   &\quad \cdot \frac{\ln(\lVert x - p \rVert/r_1)}{\ln(r_2/r_1)}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $p \in U$.

1. (Removable singularity) Let $u$ be harmonic on $U - \{p\}$. Suppose that for every $\varepsilon > 0$ there is $s$ with $0 < s < 1$ and $B(p, s) \subseteq U$ such that for all $x$ with $0 < \lVert x - p \rVert < s$
   $$
   |u(x)| \le \varepsilon\ln\frac{1}{\lVert x - p \rVert}.
   $$
   Then there is exactly one harmonic function $v$ on $U$ with $v = u$ on $U - \{p\}$. In particular the hypothesis holds if $u$ is bounded on some open ball centred at $p$ with $p$ removed.
2. (Continuous functions) If $v : U \to \mathbb{R}$ is continuous and harmonic on $U - \{p\}$, then $v$ is harmonic on $U$.
3. (Prescribing a value at the centre) Let $R > 0$, $S = \{y : \lVert y - p \rVert = R\}$, let $\varphi : S \to \mathbb{R}$ be continuous and $\gamma$ real. There is a continuous $v : C(p, R) \to \mathbb{R}$ that is harmonic on $B(p, R) - \{p\}$ with $v = \varphi$ on $S$ and $v(p) = \gamma$ if and only if
   $$
   \begin{aligned}
   \gamma &= \frac{1}{2\pi}\int_{-\pi}^{\pi}\varphi(p_1 + R\cos t, \\
   &\qquad\qquad p_2 + R\sin t)\,dt.
   \end{aligned}
   $$
4. (Between two concentric circles) Let $0 < r_1 < r_2$, let $a$, $b$ be real, and let $K = \{x : r_1 \le \lVert x - p \rVert \le r_2\}$. There is exactly one continuous function on $K$ that is harmonic in $\operatorname{Int} K$, equal to $a$ where $\lVert x - p \rVert = r_1$ and to $b$ where $\lVert x - p \rVert = r_2$, namely
   $$
   \begin{aligned}
   u(x) &= a + (b - a) \\
   &\quad \cdot \frac{\ln(\lVert x - p \rVert/r_1)}{\ln(r_2/r_1)}.
   \end{aligned}
   $$
:::

## 직관

판의 한가운데 한 점에만 온도를 정해 줄 수 있을까요? (3)은 그럴 수 없다고 말합니다. 가운데 점의 값은 이미 원 위의 값의 평균으로 정해져 있고, 다른 값을 요구하면 연속인 해가 없습니다. 콤팩트 집합 $C(p, R)$에서 점 $p$ 하나를 더 경계로 삼는 문제에는 해가 없을 수 있는 것입니다.

(4)의 식으로 까닭을 볼 수 있습니다. 바깥 원에서 $0$, 안쪽 원에서 $1$로 정하면 해는 $\ln(r_2/\lVert x - p \rVert)/\ln(r_2/r_1)$입니다. 점 $x$를 정해 두고 안쪽 원의 반지름 $r_1$을 줄이면 이 값은 $0$에 가까워집니다. 안쪽 원이 점으로 줄어들면 거기서 정한 값은 다른 점에 아무 영향도 주지 못합니다.

(1)의 증명은 이 생각을 부등식으로 쓴 것입니다. $u$와 원판의 디리클레 문제의 해 $h$의 차는 바깥 원에서 $0$입니다. 안쪽의 작은 원에서 그 차가 로그의 작은 배수보다 작으면, 최대 원리에 의해 두 원 사이에서도 그 배수보다 작습니다. 배수를 얼마든지 작게 할 수 있으므로 차는 $0$입니다. $p$ 가까이에서 $u$가 로그보다 느리게 커진다는 가정은 작은 원에서 비교할 때 쓰입니다.

복소해석에서는 정칙함수에 대해서도 제거가능 특이점이라는 말을 씁니다. 이 항목의 것은 조화함수로 넓혀진다는 뜻이고, 대상도 실숫값 함수입니다.

## 증명

:::idea
디리클레 문제의 해 $h$와의 차 $w = u - h$를 $2\varepsilon\ln(R/\lVert x - p \rVert)$와 두 동심원 사이에서 견줍니다. 바깥 원에서는 둘 다 $0$이고, 안쪽 원이 충분히 작으면 로그 쪽이 더 큽니다.
:::

:::hint
$\varepsilon\ln\frac{1}{s} + B \le 2\varepsilon\ln\frac{R}{s}$는 $\ln\frac{1}{s} \ge \frac{B}{\varepsilon} - 2\ln R$와 같은 말입니다.
:::

:::hint
두 동심원 사이의 집합에서는 점 $p$가 빠져 있으므로 $u$도 $\ln\lVert x - p \rVert$도 조화입니다.
:::

:::proof
**로그 함수.** $x \ne p$에서 값이 $\ln\lVert x - p \rVert$인 함수는 $\mathbb{R}^2 - \{p\}$ 위의 조화함수이다. $p = (0, 0)$이면 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에서 $n = 2$, $\varphi = \ln$인 경우이고, 일반의 $p$에서는 그 (3)의 (ii)를 $\psi(x) = x - p$로 쓴다. 두 항목의 조화함수가 같다는 것은 그 (1)이다.

**두 동심원 사이의 집합.** $0 < s < R$이고 $K_s = \{x : s \le \lVert x - p \rVert \le R\}$라 하자. $K_s$는 닫힌집합이고 유계이므로 콤팩트이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). $\{x : s < \lVert x - p \rVert < R\}$는 $K_s$에 포함되는 열린집합이므로 $\operatorname{Int} K_s$에 포함되고, 콤팩트 집합의 최대 원리의 (1)에 의해 $\partial K_s$의 점은 $\lVert x - p \rVert = s$이거나 $\lVert x - p \rVert = R$이다. 또 $\operatorname{Int} K_s$는 $C(p, R)$의 내부에 포함되고 $p$를 원소로 갖지 않으므로, [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 진술 첫머리에 의해 $B(p, R) - \{p\}$에 포함된다.

**1의 증명.** $C(p, R) \subseteq U$인 양수 $R$를 잡고, $h$를 $\lVert y - p \rVert = R$인 점에서의 $u$의 값을 경계값으로 하는 $C(p, R)$에서의 디리클레 문제의 해라 하자(원판의 디리클레 문제의 (2)). $C(p, R)$에서 $|h| \le B$인 실수 $B$가 있다. $C(p, R) - \{p\}$에서 $w = u - h$라 하자. $w$는 연속이고 $B(p, R) - \{p\}$에서 조화이며 $\lVert x - p \rVert = R$이면 $w(x) = 0$이다. $w = 0$임을 보이자.

$0 < \lVert x - p \rVert < R$인 점 $x$와 $\varepsilon > 0$을 정한다. 가정과 $\ln$이 아래로 유계가 아니라는 것([[laws-of-logarithm|로그의 성질]]의 (5))에 의해, $0 < s < \lVert x - p \rVert$이고 $s < 1$이며 $\lVert y - p \rVert = s$인 모든 점 $y$에서 $|u(y)| \le \varepsilon\ln\frac{1}{s}$이고
$$
\ln\frac{1}{s} \ge \frac{B}{\varepsilon} - 2\ln R
$$
인 $s$가 있다. 마지막 부등식에 $\varepsilon$을 곱해 정리하면 $B + \varepsilon\ln\frac{1}{s} \le 2\varepsilon\ln\frac{1}{s} + 2\varepsilon\ln R = 2\varepsilon\ln\frac{R}{s}$이다. 그러므로 $\lVert y - p \rVert = s$이면
$$
\begin{aligned}
|w(y)| &\le \varepsilon\ln\frac{1}{s} + B \\
&\le 2\varepsilon\ln\frac{R}{\lVert y - p \rVert}
\end{aligned}
$$
이다.

$K_s$에서 두 함수 $g_+$, $g_-$를
$$
g_{\pm}(y) = \pm w(y) - 2\varepsilon\ln\frac{R}{\lVert y - p \rVert}
$$
로 정한다. 둘은 $K_s$에서 연속이고 $\operatorname{Int} K_s$에서 조화이다. $\lVert y - p \rVert = R$이면 $w(y) = 0$이고 $\ln 1 = 0$이므로 $g_{\pm}(y) = 0$이고, $\lVert y - p \rVert = s$이면 방금 본 것에 의해 $g_{\pm}(y) \le 0$이다. 콤팩트 집합의 최대 원리의 (3)의 (i)에 의해 $K_s$에서 $g_{\pm} \le 0$이다. $x \in K_s$이므로
$$
|w(x)| \le 2\varepsilon\ln\frac{R}{\lVert x - p \rVert}
$$
이다. 오른쪽의 로그는 $\varepsilon$에 따르지 않고 $\varepsilon$은 아무 양수이므로 $w(x) = 0$이다.

따라서 $C(p, R) - \{p\}$에서 $u = h$이다. $U - \{p\}$에서 $v = u$, $v(p) = h(p)$로 정하면 $v$는 $B(p, R)$에서 $h$와 같고 $U - \{p\}$에서 $u$와 같으므로 $U$ 위의 조화함수이다. 그런 $v$는 $p$에서 연속이고, $p$의 둘레에 $p$가 아닌 $U$의 점이 얼마든지 가까이 있으므로 $v(p)$는 $u$로 정해진다. 그러므로 $v$는 하나뿐이다.

$0 < \lVert x - p \rVert < s_0$에서 $|u(x)| \le B_0$이라 하자. $\varepsilon > 0$이면 $s \le s_0$이고 $s < 1$이며 $B(p, s) \subseteq U$이고 $\varepsilon\ln\frac{1}{s} \ge B_0$인 양수 $s$가 있다. $0 < \lVert x - p \rVert < s$이면 $\varepsilon\ln\frac{1}{\lVert x - p \rVert} > \varepsilon\ln\frac{1}{s} \ge |u(x)|$이므로 가정이 성립한다.

**2의 증명.** $v$는 $p$에서 연속이므로 $p$를 중심으로 하는 어떤 열린 공에서 유계이다. (1)에 의해 $U - \{p\}$에서 $v$와 같은 $U$ 위의 조화함수 $v_1$이 있다. $v$와 $v_1$은 둘 다 $p$에서 연속이고 $p$ 밖에서 같으므로 $v(p) = v_1(p)$이고, $v = v_1$이다.

**3의 증명.** 그런 $v$가 있으면 (2)에 의해 $v$는 $B(p, R)$에서 조화이고, 경계값이 $\varphi$인 디리클레 문제의 해이다. 원판의 디리클레 문제의 (6)의 첫 식에 의해 $\gamma = v(p)$는 진술의 적분값이다. 거꾸로 $\gamma$가 그 값이면 경계값이 $\varphi$인 디리클레 문제의 해가 조건을 만족한다.

**4의 증명.** $x$에서의 값이 $\ln(\lVert x - p \rVert/r_1) = \ln\lVert x - p \rVert - \ln r_1$인 함수는 $K$에서 연속이고 $\operatorname{Int} K$에서 조화이므로, 진술의 $u$도 그렇다. $\lVert x - p \rVert = r_1$이면 $\ln 1 = 0$이므로 $u(x) = a$이고, $\lVert x - p \rVert = r_2$이면 $u(x) = a + (b - a) = b$이다. 위에서 $s = r_1$, $R = r_2$로 두고 본 것에 의해 $\partial K$의 점은 두 원 가운데 하나에 있으므로, 유일성은 콤팩트 집합의 최대 원리의 (4)이다.
:::

## 예시와 반례

:::example[안쪽 원이 줄어들 때의 값]
$p = (0, 0)$, $r_2 = 1$이고 안쪽 원에서 $a = 1$, 바깥 원에서 $b = 0$이라 합니다. (4)에 의해 $\lVert x \rVert = \frac{1}{2}$인 점의 값은 $\ln 2/\ln(1/r_1)$입니다. $r_1 = \frac{1}{4}$이면 $\frac{1}{2}$, $r_1 = 2^{-10}$이면 $\frac{1}{10}$, $r_1 = 2^{-100}$이면 $\frac{1}{100}$입니다. 안쪽 원에서 값을 늘 $1$로 정해도 이 점의 값은 $0$으로 갑니다.
:::

:::counterexample[로그는 한 점으로 넓혀지지 않는다]
$u(x) = \ln\lVert x \rVert$는 $\mathbb{R}^2 - \{(0, 0)\}$에서 조화입니다. $0 < \lVert x \rVert < 1$이면 $|u(x)| = \ln\frac{1}{\lVert x \rVert}$이므로 (1)의 부등식은 $\varepsilon \ge 1$이면 성립하고 $\varepsilon < 1$이면 성립하지 않습니다. $u$는 원점 가까이에서 유계가 아니므로 원점에서 연속인 함수로 넓힐 수 없습니다. (1)의 가정에서 "모든 양수 $\varepsilon$"을 "어떤 양수 $\varepsilon$"으로 바꿀 수 없습니다.
:::

:::counterexample[원판의 중심에서 다른 값을 요구하는 문제]
$C((0, 0), 1)$에서 연속이고 $B((0, 0), 1) - \{(0, 0)\}$에서 조화이며 원 위에서 $0$, 원점에서 $1$인 함수는 없습니다. (3)에 의해 원점의 값은 $0$이어야 하기 때문입니다. $B((0, 0), 1) - \{(0, 0)\}$의 경계에 연속으로 정해 준 값이라도 그것을 경계값으로 하는 연속인 해가 없을 수 있습니다.
:::

## 확인 질문

:::check[평면에서 한 점을 뺀 곳에서 조화이고 유계인 함수는 어떤 함수인가?]
상수함수입니다. 유계이므로 (1)에 의해 평면 전체의 조화함수로 넓혀지고, 넓힌 함수도 유계입니다(뺀 점의 값은 둘레의 값의 극한입니다). [[liouville-theorem-for-harmonic-functions|조화함수의 리우빌 정리]]의 (1)에 의해 상수함수입니다.
:::

:::check[(1)의 가정을 "p 가까이에서 0 이상"으로 바꾸면 결론이 성립하는가?]
성립하지 않을 수 있습니다. $p = (0, 0)$이고 $u(x) = -\ln\lVert x \rVert$이면 $0 < \lVert x \rVert < 1$에서 $u(x) > 0$이고 조화이지만 원점까지 넓혀지지 않습니다. 한쪽으로만 유계인 것으로는 충분하지 않습니다.
:::
