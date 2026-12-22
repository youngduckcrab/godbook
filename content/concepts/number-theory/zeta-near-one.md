---
title: 1 근처의 제타 함수
title_en: The Zeta Function near 1
aliases: [제타 함수와 오일러–마스케로니 상수, 제타 함수의 상수항, "ζ(s) - 1/(s-1) 의 극한", constant term of the zeta function at 1]
kind: theorem
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "제타 함수에서 1/(s-1) 을 빼면 s = 1 에서 메워지고, 메운 값은 오일러–마스케로니 상수이다. 같은 말로 함수 Z 의 1 에서의 미분계수가 오일러–마스케로니 상수이다."
requires: [zeta-comparison-terms, regularized-zeta-function, zeta-continuation, harmonic-sum-and-euler-constant, telescoping-sum, linearity-and-order-of-finite-sums, finite-sum-of-reals, natural-logarithm, limit-of-sequence, tail-of-a-sequence, sum-of-a-series, right-half-plane, complex-field, complex-series, complex-derivative, limit-of-complex-function, isolated-singularity, riemann-removable-singularity-theorem]
proof: full
sources:
  - ref: mathlib4-zeta
    loc: "tendsto_riemannZeta_sub_one_div, ZetaAsymp.lean:333–335 (진술); 파일 머리의 'Outline of arguments', 34–43; term_tsum_one, 141–153; isBigO_riemannZeta_sub_one_div, 367–368"
    checked: original
    note: "ζ(s) − 1/(s − 1) 이 s → 1 에서 γ 로 간다는 것이 (2)이다. 출처는 실수 s 에서 ∫_n^{n+1} (x − n)/x^{s+1} dx 의 합 F(s) 가 [1, ∞) 에서 연속이고 F(1) = 1 − γ 임을 보여 오른쪽 극한을 얻고, 제거가능 특이점의 판정으로 복소수의 극한으로 옮긴다. F(1) 의 계산은 부분합을 로그와 조화수로 적는 것이라 이 항목의 (1)의 증명과 같은 셈이다. 이 항목은 연속 대신 급수의 항별 미분을 쓴다. isBigO_riemannZeta_sub_one_div 는 1 가까이에서 유계라는 것으로 (3)에 해당한다."
  - ref: mathlib4-zeta
    loc: "riemannZeta₀, ZetaAsymp.lean:554–556; differentiable_riemannZeta₀, 573–581; deriv_riemannZeta₁_one, 591–595"
    checked: original
    note: "출처의 riemannZeta₀ 은 ζ(s) − (s − 1)^{−1} 을 1 에서 γ 로 채운 함수이고, (2)의 채운 함수와 0 < Re s 에서 같다. deriv_riemannZeta₁_one 은 (s − 1)ζ(s) 를 채운 함수의 1 에서의 도함수가 γ 라는 것으로 (1)과 같다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
함수 $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$는 [[regularized-zeta-function|함수 Z]], 제타 함수 $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$는 [[zeta-continuation|제타 함수의 연장]]의 것이다. 오른쪽 반평면 $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]], 오일러–마스케로니 상수 $\gamma_E$는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 것이다. 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 극한 $\lim_{s \to 1}$은 [[limit-of-complex-function|복소함수의 극한]]의 것이고, 제거가능 특이점과 채운 함수는 [[isolated-singularity|고립 특이점]]의 것이다. 다음이 성립한다.

1. ($\mathsf{Z}$의 $1$에서의 미분계수) $\mathsf{Z}'(1) = \gamma_E$이다.
2. (**$1$ 근처의 제타 함수**) $s$에서의 값이 $\zeta(s) - \dfrac{1}{s - 1}$인 함수 $\mathbb{H}_0 - \{1\} \to \mathbb{C}$는 정칙함수이고, $1$은 이 함수의 제거가능 특이점이다. $1$에서 채운 함수의 $1$에서의 값은 $\gamma_E$이다. 곧
   $$
   \lim_{s \to 1} \Bigl( \zeta(s) - \frac{1}{s - 1} \Bigr) = \gamma_E
   $$
   이다.
3. (유계) 실수 $r > 0$과 $B$가 있어 $0 < |s - 1| < r$인 모든 복소수 $s$에서 $0 < \operatorname{Re} s$이고 $\Bigl| \zeta(s) - \dfrac{1}{s - 1} \Bigr| \le B$이다.
:::

:::english
The function $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$ and the zeta function $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$ are those of the entry on the function $\mathsf{Z}$ and the entry on the continuation of the zeta function. The right half-plane $\mathbb{H}_0$ and the Euler–Mascheroni constant $\gamma_E$ are those of their own entries. The convention of writing a real number in place of a complex number, holomorphic functions and derivatives, and the limit $\lim_{s \to 1}$ are those of the entries on complex numbers, complex differentiation and limits of complex functions. Removable singularities and filled-in functions are those of the entry on isolated singularities. The following hold.

1. (Derivative of $\mathsf{Z}$ at $1$) $\mathsf{Z}'(1) = \gamma_E$.
2. (**The zeta function near $1$**) The function $\mathbb{H}_0 - \{1\} \to \mathbb{C}$ whose value at $s$ is $\zeta(s) - \dfrac{1}{s - 1}$ is holomorphic, and $1$ is a removable singularity of it. The value at $1$ of the function filled in at $1$ is $\gamma_E$. That is,
   $$
   \lim_{s \to 1} \Bigl( \zeta(s) - \frac{1}{s - 1} \Bigr) = \gamma_E.
   $$
3. (Boundedness) There are real numbers $r > 0$ and $B$ such that every complex number $s$ with $0 < |s - 1| < r$ satisfies $0 < \operatorname{Re} s$ and $\Bigl| \zeta(s) - \dfrac{1}{s - 1} \Bigr| \le B$.
:::

## 직관

$\zeta(s)$는 $s = 1$에서 극을 갖고, 극의 가장 큰 부분은 $1/(s - 1)$입니다. 그것을 빼고 남는 것이 $1$에서 얼마인지가 (2)의 물음이고, 답은 조화수와 로그의 차의 극한 $\gamma_E$입니다.

우연히 같은 수가 나온 것이 아닙니다. $\gamma_E$는 합 $\sum_{n=1}^{N} n^{-1}$에서 적분 $\int_1^N x^{-1}\,dx$를 뺀 것의 극한이고, $1 < \operatorname{Re} s$에서 $\zeta(s) - \tfrac{1}{s - 1}$은 합 $\sum n^{-s}$에서 $x^{-s}$의 $1$부터 끝없이 뻗은 적분에 해당하는 $\tfrac{1}{s - 1}$을 뺀 것입니다. 둘 다 계단 모양의 넓이에서 곡선 아래의 넓이를 뺀 것이고, 지수만 $1$과 $s$로 다릅니다. $s$를 $1$로 보내면 뒤의 것이 앞의 것으로 갑니다. 증명은 이것을 항마다의 도함수 $c_n'(1) = n^{-1} - \bigl(\ln(n + 1) - \ln n\bigr)$로 확인합니다.

## 증명

"차 (n)"은 [[zeta-comparison-terms|합과 적분의 차]]의, "Z (n)"은 [[regularized-zeta-function|함수 Z]]의, "조화 (n)"은 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 번호입니다.

:::idea
$\mathsf{Z}'(1) = \sum c_n'(1)$의 부분합은 $\sum_{n=1}^{N} n^{-1} - \ln(N + 1)$이고, $\zeta(s) - \tfrac{1}{s - 1}$은 $\mathsf{Z}$의 $1$에서의 차분몫이다.
:::

:::hint
$\mathsf{Z}(1) = 1$이다. $\zeta(s) - \tfrac{1}{s - 1}$을 $\mathsf{Z}$로 써 보라.
:::

:::proof
**1의 증명.** Z (1)과 차 (5)에 의해 $\mathsf{Z}'(1) = \sum_{n=1}^{\infty} c_n'(1)$이고, $c_n'(1)$은 실수 $n^{-1} - \bigl(\ln(n + 1) - \ln n\bigr)$이다. [[complex-series|복소 급수]]의 (3)에 의해 이 합은 실수 항의 급수의 합과 같다. $N$이 자연수일 때 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)과 [[telescoping-sum|망원 합]]의 (3)에 의해 $N$번째 부분합은
$$
\begin{aligned}
t_N &= \sum_{n=1}^{N} n^{-1} - \bigl( \ln(N + 1) - \ln 1 \bigr) \\
&= \sum_{n=1}^{N} n^{-1} - \ln(N + 1)
\end{aligned}
$$
이다. $\sum_{n=1}^{N} n^{-1} = \sum_{n=1}^{N+1} n^{-1} - (N + 1)^{-1}$이므로 $t_N$은 조화 (3)의 수열의 $N + 1$번째 항이다. 그 수열은 $\gamma_E$로 수렴하고, 앞의 한 항을 뺀 꼬리도 같은 극한으로 수렴한다([[tail-of-a-sequence]]). 따라서 $(t_N)$은 $\gamma_E$로 수렴하고, [[sum-of-a-series|급수의 합의 기호]]의 (1)에 의해 급수의 합은 $\gamma_E$이다.

**2의 증명.** $\varphi : \mathbb{H}_0 \to \mathbb{C}$를 $s \ne 1$에서
$$
\varphi(s) = \frac{\mathsf{Z}(s) - \mathsf{Z}(1)}{s - 1}
$$
로, $\varphi(1) = \mathsf{Z}'(1)$로 정하자. Z (1)에 의해 $\mathsf{Z}$는 정칙함수이므로 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)에 의해 $\varphi$는 정칙함수이다. $\mathsf{Z}(1) = 1$이므로(Z (2)) $s \in \mathbb{H}_0 - \{1\}$에서
$$
\begin{aligned}
\varphi(s) &= \frac{\mathsf{Z}(s)}{s - 1} - \frac{1}{s - 1} \\
&= \zeta(s) - \frac{1}{s - 1}
\end{aligned}
$$
이다. 곧 $\varphi$는 (2)의 함수를 $1$에서 채운 함수이고 $1$은 제거가능 특이점이다. (1)에 의해 $\varphi(1) = \gamma_E$이고, [[isolated-singularity|고립 특이점]]의 (3)의 (ii)에 의해 (2)의 함수는 $1$에서 $\varphi(1)$로 수렴한다.

**3의 증명.** (2)에 의해 (2)의 함수는 $1$에서 $\gamma_E$로 수렴한다. [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (1)의 (ii)에서 (iii)으로 가는 방향에 의해 $B(1, r) \subseteq \mathbb{H}_0$인 실수 $r > 0$과 실수 $B$가 있어 $0 < |s - 1| < r$인 모든 $s$에서 부등식이 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[$1$에 가까운 점에서의 값]
$\gamma_E = 0.5772\ldots$입니다. 계산하면 다음과 같습니다.

- $\zeta(1.1) - 10 = 0.5844\ldots$
- $\zeta(1.01) - 100 = 0.5779\ldots$
- $\zeta(0.99) + 100 = 0.5764\ldots$
- $\zeta(1 + 0.1i) - \tfrac{1}{0.1i} = 0.5772\ldots + 0.0072\ldots i$

$1$의 오른쪽, 왼쪽, 위쪽 어디에서 다가가도 같은 수로 갑니다.
:::

:::example[$c_n'(1)$의 부분합]
$c_1'(1) = 1 - \ln 2 = 0.3068\ldots$, $c_2'(1) = \tfrac{1}{2} - \ln\tfrac{3}{2} = 0.0945\ldots$, $c_3'(1) = \tfrac{1}{3} - \ln\tfrac{4}{3} = 0.0456\ldots$입니다. $N = 10$까지의 합은 $0.5310\ldots$, $N = 100$까지의 합은 $0.5722\ldots$로 $\gamma_E$에 아래에서 다가갑니다.
:::

:::counterexample[$\tfrac{1}{s - 1}$ 대신 $\tfrac{2}{s - 1}$를 빼면]
$\zeta(s) - \tfrac{2}{s - 1} = \bigl(\zeta(s) - \tfrac{1}{s - 1}\bigr) - \tfrac{1}{s - 1}$입니다. 괄호 안은 (3)에 의해 $1$ 근처에서 유계인데 $\tfrac{1}{s - 1}$은 유계가 아니므로 이 함수도 유계가 아니고, $1$은 제거가능 특이점이 아닙니다. 빼는 항의 계수는 유수 $1$이어야 합니다.
:::

## 확인 질문

:::check[(2)는 실수 $u > 1$에서 $\tfrac{1}{u - 1} \le \zeta(u) \le \tfrac{u}{u - 1}$이라는 것과 맞는가?]
맞습니다. 이 부등식에서 $\tfrac{1}{u - 1}$을 빼면 $0 \le \zeta(u) - \tfrac{1}{u - 1} \le 1$입니다. $u$를 $1$로 보내면 $0 \le \gamma_E \le 1$을 얻고, 이것은 $\gamma_E = 0.5772\ldots$와 맞습니다. (2)는 그 사이의 어느 수로 가는지까지 말합니다.
:::

:::check[(1)로 $\mathsf{Z}(1.01)$을 어림하면?]
$\mathsf{Z}(1) = 1$이고 $\mathsf{Z}'(1) = \gamma_E$이므로 $\mathsf{Z}(1.01)$은 $1 + 0.01\,\gamma_E = 1.00577\ldots$에 가깝습니다. $\zeta(1.01) = 100.5779\ldots$이므로 $\mathsf{Z}(1.01) = 0.01\,\zeta(1.01) = 1.00577\ldots$로 소수점 아래 다섯 자리까지 같습니다.
:::
