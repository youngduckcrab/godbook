---
title: E₂ 의 변환식
title_en: Transformation Formula for the Weight-Two Eisenstein Series
aliases: [E₂ 의 준모듈러성, G₂ 의 변환식, transformation of E₂, quasi-modularity of E₂]
kind: theorem
field: number-theory
msc: ["11F11", "40B05"]
level: undergrad
proof: full
summary: "𝐄₂(−1/z) = z²𝐄₂(z) + 12z/(2πi) 이고, 아랫줄이 (c, d) 인 SL₂(ℤ) 의 모든 원소에서 (cz + d)²𝐄₂(z) 에 12c(cz + d)/(2πi) 가 더해진다. 남는 항은 1/(mz + n)² 을 더하는 두 차례의 합이 −2πi/z 만큼 다르다는 데서 나온다. 따라서 𝐄₂ 는 어떤 무게의 모듈러 형식도 아니다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, sum-of-a-series, p-series, intermediate-value-theorem, exponential-function, definition-of-pi, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, convergence-of-complex-sequences, limit-laws-for-complex-sequences, symmetric-finite-sum, complex-series, absolute-convergence-of-complex-series, complex-exponential-function, addition-law-of-complex-exponential, absolutely-summable-complex-function, cotangent-partial-fractions-on-upper-half-plane, upper-half-plane, lattice-lower-bound, q-expansion, modular-group-is-a-free-product, two-generators-of-sl2z, moebius-action-on-upper-half-plane, equivalent-points-in-fundamental-domain, weight-k-transformation, modular-form, weight-two-eisenstein-series]
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/EisensteinSeries/E2/Transform.lean:107–124 (aux_identity), 127–166 (G2_eq_tsum_G2Term, G2_S_action_eq_tsum_G2Term), 187–216 (G2_S_transform, G2_slash_action), 218 (E2_slash_action); E2/Summable.lean:197–296 (telescope_aux 부터 tsum_tsum_symmetricIco_sub_eq 까지); E2/Defs.lean:61–102 (D2, D2_mul, D2_inv, D2_S)"
    checked: original
    note: "증명의 길을 여기에서 가져왔다. 망원 꼴의 항을 빼서 절대합가능한 이중합으로 바꾸고, 빼 놓은 항의 두 차례의 합 0 과 −2πi/z 를 코탄젠트의 급수로 구하는 것이 같다. 출처는 망원 꼴의 항을 1/(mz + n) − 1/(mz + n + 1) 로 잡고 m = 0 인 항도 함께 다루어 두 점에서 보정하는 항 δ 를 둔다. 이 항목은 1/(mz + n − 1) − 1/(mz + n) 을 쓰고 m = 0 인 항을 미리 떼어 보정하지 않는다. (3)의 증명에 쓰는 c/(cz + d) 의 곱셈 규칙은 출처의 D2_mul 이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.4절, Exercise 3.15 의 4, p.18; 3.6절, Proposition 3.23, p.21; Exercise 3.26 의 2 와 5, p.22; 6.3절 Examples of Modular Forms on Subgroups, p.45"
    checked: original
    note: "(3)의 식이 이 명제의 둘째 식이다. 출처는 E₂*(τ) = E₂(τ) − 3/(π Im τ) 가 무게 2 의 등식을 정확히 만족한다는 것을 헤케의 수렴 인자로 얻고, 거기서 (3)을 이끌어 낸다. Exercise 3.26 의 5 는 Σ m/(e^{2πm} − 1) = 1/24 − 1/(8π) 이고, 이것은 (4)의 𝐄₂(i) = 3/π 와 같은 사실이다. 확인 질문의 h 는 Exercise 3.26 의 2 가 다루는 함수에서 F = E₂, N = 2 로 둔 것의 −1 배이고, 남는 항이 지워진다는 결론도 같다. Exercise 3.15 의 4 는 같은 합 Σ n/(e^{2πn} − 1) 을 Proposition 3.23 으로 구하라는 문제이다. 6.3절은 N·E₂(Nτ) − E₂(τ) 가 군 Γ₀(N) 의 무게 2 인 형식이라고 적고, N = 2 이면 확인 질문의 h 이다."
  - ref: eastwood-moore-four-squares
    loc: "10절, Theorem 9 와 그 증명, (30), p.20–22; Corollary 3, p.22"
    checked: original
    note: "(3)과 같은 식이다(6/(πi) = 12/(2πi)). 출처는 이계 미분방정식의 해공간에 SL₂(ℤ) 가 작용하는 꼴을 써서 증명한다. Corollary 3 의 증명은 L(τ) 와 L(τ + 1/2) 의 변환식을 빼서 남는 항을 지운다. 두 함수를 빼서 남는 항을 없앤다는 점이 확인 질문의 h 와 같다."
  - ref: rose-introduction-modular-forms
    loc: "1.3절 Quasi-modular forms, Proposition 6, p.9; Remark 8, p.10; 1.4절 Applications of Modular forms, Example 1, p.13; 1.6절 Exercises, 연습문제 6, p.21"
    checked: original
    note: "출처는 𝚫 가 무게 12 의 등식을 만족한다는 것을 미분해 𝐄₂ 의 변환식을 얻는다. 출처의 식에는 남는 항이 12c/(cτ + d) 로 적혀 있고 1/(2πi) 가 없다. 증명이 쓰는 E₂ = (d/dτ) log Δ 에도 1/(2πi) 가 없다. Remark 8 은 절대수렴하지 않는 이중 급수의 차례를 바꾸어서도 이 식을 얻을 수 있다고 말하고, 이 항목이 그 길로 증명한다. Example 1 과 연습문제 6 은 E₂(τ) − 6i/Im τ 가 무게 2 의 등식을 만족한다고 적는다. 6i 를 2πi 로 나누면 3/π 이므로, 여기에서도 1/(2πi) 가 빠져 있다."
  - ref: stein-modular-forms
    loc: "5.3절 Explicit Basis for the Eisenstein Subspace, Theorem 5.8, p.88"
    checked: original
    note: "t > 1 이면 E₂(q) − tE₂(qᵗ) 가 M₂(Γ₀(t)) 의 모듈러 형식이라고 적는다. 출처의 E₂ 는 q 의 계수가 1 이 되게 맞춘 것이어서 𝐄₂ 의 −1/24 배이다. t = 2 이면 확인 질문의 h 의 1/24 배이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
함수 $\mathbf{E}_2$, $\mathbf{G}_2 : \mathfrak{H} \to \mathbb{C}$는 [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]], 집합 위의 합과 절대합가능하다는 것은 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 행렬 $S$, $T$와 아랫줄은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]], 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 것이다. 모듈러 형식과 그 무게는 [[modular-form|모듈러 형식과 첨점 형식]], $\rho = \exp(2\pi i/3)$은 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 것이다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이다.

1. ($S$에서의 변환식)
   $$
   \begin{aligned}
   \mathbf{G}_2(-1/z) &= z^2\,\mathbf{G}_2(z) - 2\pi i z, \\
   \mathbf{E}_2(-1/z) &= z^2\,\mathbf{E}_2(z) + \frac{12z}{2\pi i}
   \end{aligned}
   $$
   이다.
2. (더하는 차례에 따른 차)
   $$
   \begin{aligned}
   &\sum_{n \in \mathbb{Z}} \sum_{m \in \mathbb{Z} - \{0\}} \frac{1}{(mz + n)^2} \\
   &\quad = \sum_{m \in \mathbb{Z} - \{0\}} \sum_{n \in \mathbb{Z}} \frac{1}{(mz + n)^2} \\
   &\qquad - \frac{2\pi i}{z}
   \end{aligned}
   $$
   이다. 따라서 $(m, n)$에서의 값이 $(mz + n)^{-2}$인 함수는 $(\mathbb{Z} - \{0\}) \times \mathbb{Z}$ 위에서 절대합가능하지 않다.
3. (모든 원소에서의 변환식) $\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$이면
   $$
   \begin{aligned}
   \mathbf{E}_2(\gamma \cdot z) &= (cz + d)^2\,\mathbf{E}_2(z) \\
   &\quad + \frac{12c\,(cz + d)}{2\pi i}
   \end{aligned}
   $$
   이다.
4. (두 점에서의 값)
   $$
   \mathbf{E}_2(i) = \frac{3}{\pi}, \qquad \mathbf{E}_2(\rho) = \frac{2\sqrt{3}}{\pi}
   $$
   이다.
5. (모듈러 형식이 아니다) 모든 정수 $k$에서 $\mathbf{E}_2$는 무게 $k$인 모듈러 형식이 아니다.
:::

:::english
The functions $\mathbf{E}_2$, $\mathbf{G}_2 : \mathfrak{H} \to \mathbb{C}$ are those of the entry on the Eisenstein series of weight two, and sums over a set and absolute summability are those of the entry on sums of complex-valued functions. The upper half-plane $\mathfrak{H}$ is that of the entry on it, the group $SL_2(\mathbb{Z})$ that of the entry on the modular group as a free product, the matrices $S$, $T$ and the bottom row are those of the entry on two matrices of $SL_2(\mathbb{Z})$, and the action $\gamma \cdot z$ is that of the entry on the action on the upper half-plane. Modular forms and their weights are those of the entry on modular forms, and $\rho = \exp(2\pi i/3)$ is that of the entry on equivalent points of the fundamental domain.

The following hold. Below, $z \in \mathfrak{H}$.

1. (Transformation under $S$)
   $$
   \begin{aligned}
   \mathbf{G}_2(-1/z) &= z^2\,\mathbf{G}_2(z) - 2\pi i z, \\
   \mathbf{E}_2(-1/z) &= z^2\,\mathbf{E}_2(z) + \frac{12z}{2\pi i}.
   \end{aligned}
   $$
2. (Difference between the two orders of summation)
   $$
   \begin{aligned}
   &\sum_{n \in \mathbb{Z}} \sum_{m \in \mathbb{Z} - \{0\}} \frac{1}{(mz + n)^2} \\
   &\quad = \sum_{m \in \mathbb{Z} - \{0\}} \sum_{n \in \mathbb{Z}} \frac{1}{(mz + n)^2} \\
   &\qquad - \frac{2\pi i}{z}.
   \end{aligned}
   $$
   Hence the function whose value at $(m, n)$ is $(mz + n)^{-2}$ is not absolutely summable over $(\mathbb{Z} - \{0\}) \times \mathbb{Z}$.
3. (Transformation under every element) If $\gamma \in SL_2(\mathbb{Z})$ has bottom row $(c, d)$, then
   $$
   \begin{aligned}
   \mathbf{E}_2(\gamma \cdot z) &= (cz + d)^2\,\mathbf{E}_2(z) \\
   &\quad + \frac{12c\,(cz + d)}{2\pi i}.
   \end{aligned}
   $$
4. (Values at two points)
   $$
   \mathbf{E}_2(i) = \frac{3}{\pi}, \qquad \mathbf{E}_2(\rho) = \frac{2\sqrt{3}}{\pi}.
   $$
5. (Not a modular form) For every integer $k$, the function $\mathbf{E}_2$ is not a modular form of weight $k$.
:::

## 직관

[[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (2)와 (3)에 따르면 $\mathbf{G}_2(z)$와 $z^{-2}\mathbf{G}_2(-1/z)$는 같은 항 $1/(mz + n)^2$을 다른 차례로 더한 값입니다. 그 차를 직접 재는 것은 어려우므로, 두 차례의 합을 모두 셈할 수 있는 다른 항
$$
\begin{aligned}
&\frac{1}{(mz + n - 1)(mz + n)} \\
&\quad = \frac{1}{mz + n - 1} - \frac{1}{mz + n}
\end{aligned}
$$
을 빼 봅니다. 이 항은 $1/(mz + n)^2$과 아주 가까워서, 빼고 남은 것은 절댓값으로 합해집니다. 절댓값으로 합해지면 어느 차례로 더해도 같습니다. 그러니 두 차례의 차는 모두 빼 놓은 항에서 나옵니다.

빼 놓은 항은 이웃한 두 수의 차라서 $n$에 대해 먼저 더하면 서로 지워져 $0$입니다. $m$에 대해 먼저 더하면 그렇지 않습니다. $n$을 $-N$ 근처에서 $N$까지 더한 뒤에 남는 두 끝의 항 $\frac{1}{mz - N} - \frac{1}{mz + N}$은 $m$ 하나마다는 작지만, 모든 $m$에 걸쳐 더하면 $N$이 커져도 $-2\pi i/z$ 가까이에 남습니다. 코탄젠트의 부분분수 등식이 이 값을 줍니다.

남는 항에는 $z$의 일차식이 붙어 있어 (3)처럼 $c(cz + d)$ 꼴로 정리됩니다. $c = 0$이면, 곧 $z$를 정수만큼 옮기기만 하면 남는 항이 없습니다.

## 증명

:::idea
$1/(mz + n)^2$에서 망원 꼴의 항 $b(m, n)$을 빼면 $\max\{|m|, |n|\}^{-3}$으로 눌려 절대합가능해지고, 그 합은 차례를 바꾸어도 같다. 따라서 두 차례의 차는 $b$의 두 차례의 합의 차이고, 하나는 $0$, 다른 하나는 코탄젠트의 부분분수로 $-2\pi i/z$이다. (3)은 $c/(cz + d)$가 행렬의 곱에 맞게 더해진다는 것으로 $S$와 $T$에서 모든 원소로 옮긴다.
:::

:::hint
$\dfrac{1}{(mz + n)^2} - \dfrac{1}{(mz + n - 1)(mz + n)}$을 통분해 보세요. 분자에는 $-1$만 남습니다.
:::

:::hint
$w = N/z$는 아래 반평면의 점입니다. $\dfrac{4N}{m^2z^2 - N^2} = -\dfrac{2}{z} \cdot \dfrac{2w}{w^2 - m^2}$을 확인하세요.
:::

:::hint
(3)에서는 $\gamma$, $\delta$, $\gamma\delta$의 아랫줄을 $(c, d)$, $(c_1, d_1)$, $(c_2, d_2)$라 할 때 $c_2d_1 - c_1d_2 = c$라는 것을 쓰세요.
:::

:::proof
**1과 2의 증명.** $z \in \mathfrak{H}$를 정하고 $A = (\mathbb{Z} - \{0\}) \times \mathbb{Z}$로 쓴다. $(m, n) \in A$이면 $m \ne 0$이므로 $mz + n$과 $mz + n - 1$은 $0$이 아니다.
$$
\begin{aligned}
b(m, n) &= \frac{1}{mz + n - 1} - \frac{1}{mz + n}, \\
a(m, n) &= \frac{1}{(mz + n)^2} - b(m, n)
\end{aligned}
$$
으로 둔다. $b(m, n) = \dfrac{1}{(mz + n - 1)(mz + n)}$이므로
$$
\begin{aligned}
&a(m, n) \\
&\quad = \frac{(mz + n - 1) - (mz + n)}{(mz + n)^2(mz + n - 1)} \\
&\quad = \frac{-1}{(mz + n)^2(mz + n - 1)}
\end{aligned}
$$
이다.

(가: $a$는 $A$ 위에서 절대합가능하다) $R = \max\{1, |z|\}$, $y_0 = \operatorname{Im} z$, $\delta = y_0/(2R) > 0$으로 둔다. $(m, n) \in A$이고 $M = \max\{|m|, |n|\}$이면 $M \ge 1$이고, [[lattice-lower-bound|격자점 mz + n 의 아래 어림]]의 (1)에 의해 $|mz + n| \ge \delta M$이며 $|mz + (n - 1)| \ge \delta \max\{|m|, |n - 1|\}$이다. 여기서 $\max\{|m|, |n - 1|\} \ge M/2$이다. $M = |m|$이면 분명하고, $M > |m|$이면 $|n| = M > |m| \ge 1$이어서 $|n| \ge 2$이고 $|n - 1| \ge |n| - 1 \ge |n|/2$이다. 따라서
$$
|a(m, n)| \le \frac{2}{\delta^3 M^3}
$$
이다. 자연수 $N$에 대하여 $M = N$인 $(m, n) \in A$는 [[lattice-lower-bound|격자점 mz + n 의 아래 어림]]의 (3)에 의해 $8N$개 이하이므로, 그 위에서 $|a|$의 합은 $16\,\delta^{-3} N^{-2}$ 이하이고 $N^{-2}$의 급수는 수렴한다([[p-series]]의 (1)). [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (ii)에 의해 $a$는 $A$ 위에서 절대합가능하고, 같은 항목의 (6)의 (i)에 의해
$$
\begin{aligned}
&\sum_{m \in \mathbb{Z} - \{0\}} \sum_{n \in \mathbb{Z}} a(m, n) \\
&\quad = \sum_{n \in \mathbb{Z}} \sum_{m \in \mathbb{Z} - \{0\}} a(m, n)
\end{aligned}
$$
이며, 여기 나오는 안쪽과 바깥의 함수는 모두 절대합가능하다.

(나: $n$에 대해 먼저 더하기) $m \ne 0$이라 하자. $n$에서의 값이 $(mz + n)^{-2}$인 함수와 $a(m, n)$인 함수는 $\mathbb{Z}$ 위에서 절대합가능하므로([[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (2)와 (가)) 그 차 $b(m, n)$도 그렇다. $N \ge 0$인 정수 $N$에 대한 귀납법으로
$$
\begin{aligned}
&\sum_{n=-N}^{N} b(m, n) \\
&\quad = \frac{1}{mz - N - 1} - \frac{1}{mz + N}
\end{aligned}
$$
이다. $N = 0$이면 $b(m, 0)$의 정의이고, $N$에서 $N + 1$로 갈 때 $b(m, N + 1) + b(m, -N - 1)$을 더하면 $\frac{1}{mz + N}$과 $\frac{1}{mz - N - 1}$이 지워지고 $\frac{1}{mz - N - 2} - \frac{1}{mz + N + 1}$이 남는다. $N > |mz|$이면 두 분수의 절댓값은 $1/(N - |mz|)$ 이하이므로 오른쪽은 $N \to \infty$일 때 $0$으로 간다. [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (8)의 (i)에 의해 $\sum_{n \in \mathbb{Z}} b(m, n) = 0$이다. 따라서 $\sum_{n \in \mathbb{Z}} a(m, n) = \sum_{n \in \mathbb{Z}} (mz + n)^{-2}$이고, [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (2)에 의해
$$
\begin{aligned}
&\sum_{m \in \mathbb{Z} - \{0\}} \sum_{n \in \mathbb{Z}} a(m, n) \\
&\quad = \mathbf{G}_2(z) - \frac{\pi^2}{3}
\end{aligned}
$$
이다.

(다: $m$에 대해 먼저 더하기) $n$을 정하자. $m$에서의 값이 $(mz + n)^{-2}$인 함수와 $a(m, n)$인 함수는 $\mathbb{Z} - \{0\}$ 위에서 절대합가능하므로([[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (3)과 (가)) $b(m, n)$도 그렇다. $B(n) = \sum_{m \in \mathbb{Z} - \{0\}} b(m, n)$으로 두면
$$
\begin{aligned}
B(n) &= \sum_{m \in \mathbb{Z} - \{0\}} \frac{1}{(mz + n)^2} \\
&\quad - \sum_{m \in \mathbb{Z} - \{0\}} a(m, n)
\end{aligned}
$$
이다. 오른쪽의 두 합은 $n$의 함수로서 $\mathbb{Z}$ 위에서 절대합가능하므로 $B$도 절대합가능하고, [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (3), (가)의 등식, (나)의 결과를 차례로 쓰면
$$
\begin{aligned}
&\sum_{n \in \mathbb{Z}} B(n) \\
&\quad = \Bigl(z^{-2}\,\mathbf{G}_2(-1/z) - \frac{\pi^2}{3}\Bigr) \\
&\qquad - \Bigl(\mathbf{G}_2(z) - \frac{\pi^2}{3}\Bigr) \\
&\quad = z^{-2}\,\mathbf{G}_2(-1/z) - \mathbf{G}_2(z)
\end{aligned}
$$
이다.

(라: $\sum_{n \in \mathbb{Z}} B(n)$의 값) [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (8)의 (i)에 의해 이 합은 $N \to \infty$일 때 $\sum_{n=-N}^{N} B(n)$의 극한이고, $B(-n)$의 급수도 절대수렴하므로 $B(-N)$은 $0$으로 간다([[complex-series|복소 급수]]의 (7)). 따라서 자연수 $N$에 대하여
$$
C_N = \sum_{n=-N}^{N} B(n) - B(-N)
$$
이라 하면 구하는 합은 $\lim_{N \to \infty} C_N$이다. 유한 개의 절대합가능한 함수의 합은 항마다 더해도 되므로([[absolutely-summable-complex-function|복소수값 함수의 합]]의 (2)), (나)의 유한 합의 식과 $b(m, -N) = \frac{1}{mz - N - 1} - \frac{1}{mz - N}$에 의해
$$
\begin{aligned}
&C_N \\
&\ = \sum_{m \in \mathbb{Z} - \{0\}} \Bigl(\frac{1}{mz - N} - \frac{1}{mz + N}\Bigr) \\
&\ = \sum_{m \in \mathbb{Z} - \{0\}} \frac{2N}{m^2z^2 - N^2} \\
&\ = \sum_{m=1}^{\infty} \frac{4N}{m^2z^2 - N^2}
\end{aligned}
$$
이다. 마지막 등식은 항이 $m$과 $-m$에서 같으므로 같은 항목의 (5)의 (i)과 (8)의 (i)에서 나온다($0$에서의 값을 $0$으로 둔다).

$w = N/z$로 두면 $\operatorname{Im} w = -N \operatorname{Im} z/|z|^2 < 0$이고
$$
\begin{aligned}
\frac{2w}{w^2 - m^2} &= \frac{2Nz}{N^2 - m^2z^2}, \\
\frac{4N}{m^2z^2 - N^2} &= -\frac{2}{z} \cdot \frac{2w}{w^2 - m^2}
\end{aligned}
$$
이다. [[cotangent-partial-fractions-on-upper-half-plane|상반평면에서의 코탄젠트 부분분수]]의 (2)에 의해
$$
\begin{aligned}
C_N &= -\frac{2}{z}\Bigl(\pi i - \frac{z}{N} \\
&\qquad + 2\pi i \sum_{j=1}^{\infty} \exp(-2\pi i j N/z)\Bigr) \\
&= -\frac{2\pi i}{z} + \frac{2}{N} \\
&\qquad - \frac{4\pi i}{z} \sum_{j=1}^{\infty} \exp(-2\pi i j N/z)
\end{aligned}
$$
이다. $-1/z \in \mathfrak{H}$이므로 $s = |\exp(-2\pi i/z)|$는 $0 < s < 1$이고([[q-expansion|주기함수의 q-전개]]의 (1)), $|\exp(-2\pi i jN/z)| = s^{jN}$이다. 따라서 마지막 급수의 절댓값은 $\sum_{j=1}^{\infty} (s^N)^j = s^N/(1 - s^N) \le s^N/(1 - s)$ 이하이고 $0$으로 간다. 그러므로 $\lim_{N \to \infty} C_N = -2\pi i/z$이다.

(다)와 (라)를 합치면
$$
z^{-2}\,\mathbf{G}_2(-1/z) - \mathbf{G}_2(z) = -\frac{2\pi i}{z}
$$
이다. 양변에 $z^2$을 곱하면 (1)의 첫 식이고, 다시 $3/\pi^2$을 곱하면 $-2\pi i z \cdot \frac{3}{\pi^2} = -\frac{6iz}{\pi} = \frac{12z}{2\pi i}$이므로 둘째 식이다. 왼쪽의 두 함수에 [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (3)과 (2)를 넣으면 (2)의 등식이다. $(mz + n)^{-2}$이 $A$ 위에서 절대합가능하다면 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (6)의 (i)에 의해 두 이중합이 같아야 하는데 $-2\pi i/z \ne 0$이므로 절대합가능하지 않다.

**3의 증명.** $\kappa = \dfrac{12}{2\pi i}$로 쓰고, 아랫줄이 $(c, d)$인 $\gamma \in SL_2(\mathbb{Z})$에 대하여 $z$에서의 값이 $c/(cz + d)$인 함수를 $\lambda_\gamma : \mathfrak{H} \to \mathbb{C}$라 하자. [[weight-k-transformation|무게 k 의 변환]]의 $f|_2\gamma$를 쓰면, (3)은 양변을 $(cz + d)^2$으로 나누어
$$
\mathbf{E}_2|_2\gamma = \mathbf{E}_2 + \kappa\lambda_\gamma
$$
와 같은 말이다. 이 등식을 만족하는 $\gamma$ 전체의 집합을 $W$라 하자.

$\gamma$, $\delta \in SL_2(\mathbb{Z})$의 아랫줄을 $(c, d)$, $(c_1, d_1)$, $\gamma\delta$의 아랫줄을 $(c_2, d_2)$라 하고 $\delta = \begin{pmatrix} a_1 & b_1 \\ c_1 & d_1 \end{pmatrix}$라 하면 $c_2 = ca_1 + dc_1$, $d_2 = cb_1 + dd_1$이다. $J = c_2z + d_2$, $j = c_1z + d_1$로 쓰면 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (4)에 의해 $c(\delta \cdot z) + d = J/j$이다. 또
$$
\begin{aligned}
c_2 j - c_1 J &= c_2d_1 - c_1d_2 \\
&= c(a_1d_1 - b_1c_1) = c
\end{aligned}
$$
이므로
$$
\begin{aligned}
&(\lambda_\gamma|_2\delta)(z) + \lambda_\delta(z) \\
&\quad = \frac{1}{j^2} \cdot \frac{cj}{J} + \frac{c_1}{j} \\
&\quad = \frac{c + c_1J}{jJ} = \frac{c_2}{J} = \lambda_{\gamma\delta}(z)
\end{aligned}
$$
이다. 곧 $\lambda_\gamma|_2\delta + \lambda_\delta = \lambda_{\gamma\delta}$이다.

$I_2 \in W$이다($c = 0$이므로 $\lambda_{I_2} = 0$). $\gamma$, $\delta \in W$이면 [[weight-k-transformation|무게 k 의 변환]]의 (1)과 (3)의 (i)에 의해
$$
\begin{aligned}
\mathbf{E}_2|_2(\gamma\delta) &= (\mathbf{E}_2 + \kappa\lambda_\gamma)|_2\delta \\
&= \mathbf{E}_2 + \kappa\lambda_\delta + \kappa(\lambda_\gamma|_2\delta) \\
&= \mathbf{E}_2 + \kappa\lambda_{\gamma\delta}
\end{aligned}
$$
이므로 $\gamma\delta \in W$이다. $\gamma \in W$이면 $\delta = \gamma^{-1}$로 두고 $\mathbf{E}_2|_2\gamma = \mathbf{E}_2 + \kappa\lambda_\gamma$의 양변을 $\delta$로 변환하면
$$
\mathbf{E}_2 = \mathbf{E}_2|_2\delta + \kappa(\lambda_\gamma|_2\delta)
$$
인데, $\lambda_\gamma|_2\delta = \lambda_{I_2} - \lambda_\delta = -\lambda_\delta$이므로 $\mathbf{E}_2|_2\delta = \mathbf{E}_2 + \kappa\lambda_\delta$이다. 곧 $\gamma^{-1} \in W$이다. 따라서 $W$는 $SL_2(\mathbb{Z})$의 부분군이다.

$S$의 아랫줄은 $(1, 0)$이므로 $S \in W$라는 것은 $z^{-2}\mathbf{E}_2(-1/z) = \mathbf{E}_2(z) + \kappa/z$이고 이것이 (1)이다. $T$의 아랫줄은 $(0, 1)$이므로 $T \in W$라는 것은 $\mathbf{E}_2(z + 1) = \mathbf{E}_2(z)$이다. [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (2)에 의해 $W = SL_2(\mathbb{Z})$이다.

**4의 증명.** $z = i$이면 $-1/z = i$, $z^2 = -1$이므로 (1)에서 $2\mathbf{E}_2(i) = \frac{12i}{2\pi i} = \frac{6}{\pi}$이다. [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (1)에 의해 $\rho^3 = 1$이고 $\rho^2 = -\rho - 1$이므로 $-1/\rho = -\rho^2 = \rho + 1$이다. 따라서 (1)의 $z$에 $\rho$를 넣으면 왼쪽은 $\mathbf{E}_2(\rho + 1) = \mathbf{E}_2(\rho)$이고
$$
(1 - \rho^2)\,\mathbf{E}_2(\rho) = \frac{6\rho}{\pi i}
$$
이다. 양변에 $\rho^{-1}$을 곱하면 왼쪽의 인수는 $\rho^{-1} - \rho = \overline{\rho} - \rho = -\sqrt{3}\,i$이므로 $\mathbf{E}_2(\rho) = \frac{6}{\pi i \cdot (-\sqrt{3}\,i)} = \frac{6}{\sqrt{3}\,\pi} = \frac{2\sqrt{3}}{\pi}$이다.

**5의 증명.** 어떤 정수 $k$에서 $\mathbf{E}_2 \in \mathbf{M}_k$라 하자. $f = \mathbf{E}_2$에 [[modular-form|모듈러 형식과 첨점 형식]]의 (M2)를 $z = i$에서 쓰면 $\mathbf{E}_2(i) = i^k\,\mathbf{E}_2(i)$이고 (4)에 의해 $\mathbf{E}_2(i) \ne 0$이므로 $i^k = 1$이다. 양의 실수 $t$에 대하여 $z = it$를 (M2)와 (1)에 넣어 견주면
$$
i^k t^k\,\mathbf{E}_2(it) = -t^2\,\mathbf{E}_2(it) + \frac{6t}{\pi}
$$
이다. [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (4)에 의해 $\mathbf{E}_2(it)$는 실수이고, (1)에 의해 $\mathbf{E}_2(\infty) = 1$이므로 [[q-expansion|주기함수의 q-전개]]의 (6)의 (iii)에 의해 $t$가 충분히 크면 $\mathbf{E}_2(it) > 1/2$이다. 그런 $t$ 가운데 $t > 12/\pi$인 것을 잡으면 왼쪽은 $t^k\,\mathbf{E}_2(it) > 0$이다. 오른쪽은 $-\frac{t^2}{2} + \frac{6t}{\pi} = t\bigl(\frac{6}{\pi} - \frac{t}{2}\bigr)$보다 작고 이 수는 음수이므로 모순이다.
:::

## 예시와 반례

:::example[$z = 2i$와 $i/2$에서의 값]
$z = 2i$이면 $-1/z = i/2$이고 $z^2 = -4$이므로 (1)은
$$
\mathbf{E}_2(i/2) = -4\,\mathbf{E}_2(2i) + \frac{12}{\pi}
$$
입니다. $\mathbf{E}_2(2i)$는 약 $0.9999163$이고 $12/\pi$는 약 $3.8197186$이므로 $\mathbf{E}_2(i/2)$는 약 $-0.1799466$입니다. $q = \exp(-\pi)$를 넣고 급수를 직접 더해도 같은 수가 나옵니다.
:::

:::example[아랫줄이 $(1, 1)$인 행렬]
$\gamma = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$이면 (3)은
$$
\begin{aligned}
\mathbf{E}_2\Bigl(\frac{z}{z + 1}\Bigr) &= (z + 1)^2\,\mathbf{E}_2(z) \\
&\quad + \frac{12(z + 1)}{2\pi i}
\end{aligned}
$$
입니다. $z = \rho$이면 $z + 1 = -\rho^2$이고 $\frac{\rho}{\rho + 1} = -\rho^{-1} = \rho + 1$이므로 왼쪽은 $\mathbf{E}_2(\rho + 1) = \mathbf{E}_2(\rho)$이고, $\mathbf{E}_2(\rho) = 2\sqrt{3}/\pi$가 다시 나옵니다.
:::

:::counterexample[남는 항이 없는 무게 $2$의 등식]
$z = i$에서 $z^2\,\mathbf{E}_2(z) = -3/\pi$이지만 $\mathbf{E}_2(-1/z) = 3/\pi$입니다. $\mathbf{E}_2$는 정칙이고 주기가 $1$이며 $\infty$에서 유계이므로, 무게 $2$인 모듈러 형식의 조건 가운데 깨지는 것은 $S$에 대한 등식 하나입니다.
:::

## 확인 질문

:::check[$h(z) = 2\,\mathbf{E}_2(2z) - \mathbf{E}_2(z)$로 두면 $h(-1/z)$에 남는 항이 있는가?]
없습니다. $-2/z = -1/(z/2)$이므로 (1)을 $z/2$에 쓰면 $\mathbf{E}_2(-2/z) = \frac{z^2}{4}\mathbf{E}_2(z/2) + \frac{6z}{2\pi i}$입니다. 두 배 하면 남는 항이 $\frac{12z}{2\pi i}$가 되어 $\mathbf{E}_2(-1/z)$의 남는 항과 지워지고, $h(-1/z) = z^2\bigl(\frac12\mathbf{E}_2(z/2) - \mathbf{E}_2(z)\bigr)$입니다.
:::

:::check[양의 실수 $t$ 가운데 $\mathbf{E}_2(it) = 0$인 것이 있는가?]
있습니다. $t$에서의 값이 $\mathbf{E}_2(it)$인 함수는 실숫값 연속함수이고, $t = \frac12$에서 음수, $t = 1$에서 $3/\pi > 0$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $\frac12$과 $1$ 사이에 그런 $t$가 있습니다.
:::
