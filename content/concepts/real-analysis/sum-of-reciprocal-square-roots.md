---
title: 1/√m 의 부분합
title_en: Partial Sums of 1/√m
aliases: [제곱근의 역수의 합, 1/√m 의 합의 어림, sum of reciprocal square roots, partial sums of 1/sqrt(m)]
kind: theorem
field: real-analysis
msc: ["26D15", "40A05"]
level: undergrad
summary: m = 1 부터 N 까지의 1/√m 의 합에서 2√N 을 뺀 수열은 순감소하고 −3/2 보다 크며, 그 극한 C₀ 는 −3/2 이상 −1 미만이다. 그 수열과 C₀ 의 차는 0 보다 크고 1/(2√N) 이하이고, N ≤ z < N + 1 인 실수 z 에서 합과 2√z + C₀ 의 차는 1/√N 보다, 따라서 √2/√z 보다 작다. 합은 늘 2√N − 1 이하이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, finite-sum-of-reals, sequence, limit-of-sequence, limit-is-unique, monotone-convergence-theorem, limits-preserve-inequalities]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:399377, divsqrtsum.2; set.mm:399382, divsqrtsumlem; set.mm:399415, divsqrsum; set.mm:399423, divsqrtsum2; set.mm:399432, divsqrtsumo1"
    checked: original
    note: "출처는 양의 실수 x 에서 F(x) = Σ_{n=1}^{⌊x⌋} 1/√n − 2√x 로 둔 함수를 가정 divsqrtsum.2(set.mm:399377)로 정하고, divsqrsum(set.mm:399415)에서 x → ∞ 일 때 F 가 극한을 갖는다는 것을, divsqrtsum2(set.mm:399423)에서 그 극한 L 과 양의 실수 A 에 대하여 |F(A) − L| ≤ 1/√A 를 진술한다. divsqrsum 의 주석은 '(In fact, this limit is zeta ( 1 / 2 ) ~~ -u 1 . 4 6 ... .)' 이라고 적고, divsqrtsumo1(set.mm:399432)의 주석은 이것을 합의 점근 전개 '2 sqrt x + L + O ( 1 / sqrt x )' 로 적는다. 이 항목의 C₀ 는 출처의 L 과 같은 수이다(출처의 F 를 자연수에서만 본 것이 이 항목의 수열이다). 이 항목의 (3)은 출처의 어림 1/√A 보다 약한 √2/√z 를 z ≥ 1 에서만 진술한다. 출처의 증명은 도함수로 합과 적분을 비교하는 정리(증명에 쓰인 이름 dvfsumrlim3)에 기대고, 이 항목의 증명은 이웃한 제곱근의 차를 분모의 유리화로 어림하는 것으로 이 사이트가 썼다. (2)의 0 < s_N − C₀ ≤ 1/(2√N), −3/2 ≤ C₀ < −1 과 (4)의 상수는 이 항목이 정했다. 예시 'N = 4 와 N = 100 으로 끼운 C₀'에서 끼우는 실제 값 C₀ ≈ −1.460355 는 divsqrsum 의 주석이 적는 극한 ζ(1/2) ≈ −1.46… 과 같은 수이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 유리화 증명과 쌍곡선 나누기 통독, C₀ 와 어림을 N < 3000 에서 수치로 확인"
updated: 2026-12-17
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이고 $1/\sqrt{m}$은 $(\sqrt{m})^{-1}$이다. 실수의 유한 합 $\sum_{m=1}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이고, 수열, 단조, 수렴과 기호 $\lim_{N \to \infty}$는 [[sequence|수열]], [[limit-of-sequence|수열의 극한]], [[limit-is-unique|극한의 유일성]]의 것이다.

이 항목 안에서 자연수 $N$마다
$$
s_N = \sum_{m=1}^{N} \frac{1}{\sqrt{m}} - 2\sqrt{N}
$$
으로 쓰고, $(s_N)$은 이 값으로 정한 수열이다. 다음이 성립한다.

1. (이웃한 제곱근의 차) 모든 자연수 $m$에서
   $$
   \begin{gathered}
   2\bigl(\sqrt{m+1} - \sqrt{m}\bigr) < \frac{1}{\sqrt{m}}, \\
   \frac{1}{\sqrt{m}} < 2\bigl(\sqrt{m} - \sqrt{m-1}\bigr)
   \end{gathered}
   $$
   이다.
2. (수열 $s_N$과 그 극한 $C_0$) $s_1 = -1$이고, 모든 자연수 $N$에서 $s_{N+1} < s_N$이며 $-\tfrac{3}{2} < s_N$이다. 따라서 $(s_N)$은 수렴하고, 이 강의에서는 그 극한을 $C_0$으로 쓴다. 곧
   $$
   C_0 = \lim_{N \to \infty} \Bigl( \sum_{m=1}^{N} \frac{1}{\sqrt{m}} - 2\sqrt{N} \Bigr)
   $$
   이다. 모든 자연수 $N$에서
   $$
   0 < s_N - C_0 \le \frac{1}{2\sqrt{N}}
   $$
   이고, $-\tfrac{3}{2} \le C_0 < -1$이다. 특히 $|C_0| \le \tfrac{3}{2}$이고 $|C_0| \le 2$이다.
3. (실수 $z$까지의 합) $N$이 자연수이고 $z$가 $N \le z < N + 1$인 실수이면
   $$
   \begin{aligned}
   -\frac{1}{\sqrt{N}} &< \sum_{m=1}^{N} \frac{1}{\sqrt{m}} - 2\sqrt{z} - C_0 \\
   &\le \frac{1}{2\sqrt{N}}
   \end{aligned}
   $$
   이다. 따라서
   $$
   \Bigl| \sum_{m=1}^{N} \frac{1}{\sqrt{m}} - 2\sqrt{z} - C_0 \Bigr| < \frac{1}{\sqrt{N}}
   $$
   이고, $1/\sqrt{N} < \sqrt{2}/\sqrt{z}$이다.
4. (위 어림) 모든 자연수 $N$에서
   $$
   \sum_{m=1}^{N} \frac{1}{\sqrt{m}} \le 2\sqrt{N} - 1
   $$
   이고, 등호는 $N = 1$일 때 성립한다.
:::

:::english
Real arithmetic and order, square roots, finite sums of reals, sequences, monotonicity, convergence and $\lim_{N \to \infty}$ are those of the corresponding entries; $1/\sqrt{m}$ means $(\sqrt{m})^{-1}$.

Within this entry, for each natural number $N$ write
$$
s_N = \sum_{m=1}^{N} \frac{1}{\sqrt{m}} - 2\sqrt{N},
$$
and let $(s_N)$ be the sequence with these values. Then:

1. (Differences of neighbouring square roots) For every natural number $m$,
   $$
   \begin{gathered}
   2\bigl(\sqrt{m+1} - \sqrt{m}\bigr) < \frac{1}{\sqrt{m}}, \\
   \frac{1}{\sqrt{m}} < 2\bigl(\sqrt{m} - \sqrt{m-1}\bigr).
   \end{gathered}
   $$
2. (The sequence $s_N$ and its limit $C_0$) $s_1 = -1$, and for every natural number $N$ we have $s_{N+1} < s_N$ and $-\tfrac{3}{2} < s_N$. Hence $(s_N)$ converges; in this course its limit is written $C_0$. For every natural number $N$,
   $$
   0 < s_N - C_0 \le \frac{1}{2\sqrt{N}},
   $$
   and $-\tfrac{3}{2} \le C_0 < -1$. In particular $|C_0| \le \tfrac{3}{2}$ and $|C_0| \le 2$.
3. (Sums up to a real number $z$) If $N$ is a natural number and $z$ is a real number with $N \le z < N + 1$, then
   $$
   \begin{aligned}
   -\frac{1}{\sqrt{N}} &< \sum_{m=1}^{N} \frac{1}{\sqrt{m}} - 2\sqrt{z} - C_0 \\
   &\le \frac{1}{2\sqrt{N}}.
   \end{aligned}
   $$
   Hence the absolute value of the middle quantity is less than $1/\sqrt{N}$, which is less than $\sqrt{2}/\sqrt{z}$.
4. (Upper bound) For every natural number $N$,
   $$
   \sum_{m=1}^{N} \frac{1}{\sqrt{m}} \le 2\sqrt{N} - 1,
   $$
   with equality when $N = 1$.
:::

## 직관

$2\sqrt{z}$의 도함수는 $1/\sqrt{z}$이므로, $1/\sqrt{m}$을 $m = 1$부터 $N$까지 더한 것은 $2\sqrt{N}$ 근처에 있을 것이라 짐작할 수 있습니다. (1)은 이 짐작을 미분 없이 한 칸씩 확인한 것입니다. $\sqrt{m}$에서 $\sqrt{m+1}$로 갈 때 $2\sqrt{\cdot}$가 늘어나는 양은 $1/\sqrt{m}$보다 작고, $\sqrt{m-1}$에서 $\sqrt{m}$으로 갈 때 늘어나는 양은 $1/\sqrt{m}$보다 큽니다. 두 차는 모두 분모를 유리화하면 $2/(\text{제곱근 둘의 합})$이 되고, 그 분모를 $2\sqrt{m}$과 비교하는 것이 전부입니다.

그래서 합 $\sum_{m=1}^{N} 1/\sqrt{m}$은 $2\sqrt{N}$보다 조금씩 덜 자라고, 차 $s_N$은 줄어듭니다. 줄어드는 양은 한 칸마다 $\tfrac12\bigl(1/\sqrt{N} - 1/\sqrt{N+1}\bigr)$보다 작고, 이 양을 끝없이 이어 더하면 가운데가 지워져 $1/(2\sqrt{N})$만 남습니다. 그래서 $s_N$은 아래로 끝없이 내려가지 않고 $C_0$에 모이며, $N$번째 항은 $C_0$보다 $1/(2\sqrt{N})$ 넘게 위에 있지 않습니다. 증명에서는 이것을 "$s_N - 1/(2\sqrt{N})$은 늘어난다"로 씁니다.

(3)은 합의 끝을 정수가 아닌 $z$에서 끊을 때를 다룹니다. 합은 $z$가 $N$에서 $N+1$ 바로 앞까지 가는 동안 그대로이고 $2\sqrt{z}$만 자라므로, 오차가 음수 쪽으로 거의 $2\bigl(\sqrt{N+1} - \sqrt{N}\bigr)$만큼 더 갈 수 있습니다. (1)에 의해 그 양은 $1/\sqrt{N}$보다 작습니다. 그래서 (3)의 아래쪽 한계는 위쪽 한계보다 넓습니다.

## 증명

:::idea
(1)은 $2(\sqrt{m+1} - \sqrt{m}) = 2/(\sqrt{m+1} + \sqrt{m})$으로 분모를 바꿔 $2\sqrt{m}$과 비교합니다. 그러면 $s_N$은 줄어들고 $t_N = s_N - 1/(2\sqrt{N})$은 늘어나므로, 두 수열이 $C_0$을 위아래에서 끼웁니다. (3)은 $\sqrt{z}$와 $\sqrt{N}$의 차를 (1)로 누르고, (4)는 $s_N \le s_1$입니다.
:::

:::hint
$a = \sqrt{k}$, $b = \sqrt{k+1}$로 두면 $(b - a)(b + a) = 1$입니다. $s_k - s_{k+1}$과 $\tfrac12(1/a - 1/b)$를 둘 다 분자가 $b - a$인 분수로 쓰고 분모를 비교하십시오.
:::

:::hint
$t_N$이 늘어나면 $N \le M$에서 $t_N \le t_M < s_M$입니다. 이 부등식에서 $M \to \infty$로 보내십시오.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로, 제곱근은 [[square-root-exists|제곱근의 존재]]의 번호를 "제곱근의"로 인용한다. 계산 법칙 (K1)–(K10)과 나눗셈의 정의는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다.

**보조 사실 (가).** $0 \le c$, $0 \le d$인 실수 $c$, $d$에서 $\sqrt{d} \cdot \sqrt{d} - \sqrt{c} \cdot \sqrt{c} = d - c$이다(제곱근의 (1)). $c < d$이면 제곱근의 (2)에 의해 $\sqrt{c} < \sqrt{d}$이고, 제곱근의 (1)에 의해 $0 < \sqrt{d}$이므로 $0 < \sqrt{c} + \sqrt{d}$이다(순서의 (2)). 따라서 (K1)–(K10)에 의해
$$
\sqrt{d} - \sqrt{c} = \frac{d - c}{\sqrt{c} + \sqrt{d}}
$$
이다. 특히 $d - c = 1$이면 $\sqrt{d} - \sqrt{c} = 1/(\sqrt{c} + \sqrt{d})$이다.

**(1)** $m$을 자연수라 하고 $a = \sqrt{m}$, $b = \sqrt{m+1}$, $c = \sqrt{m-1}$로 두자($0 \le m - 1$이므로 $c$가 정해진다). 제곱근의 (1)에 의해 $0 < a$이고 $0 \le c$이며, 제곱근의 (2)에 의해 $c < a < b$이다. (가)에 의해 $b - a = 1/(a + b)$, $a - c = 1/(c + a)$이다.

$0 < a < b$이므로 순서의 (2)의 (ii), (iv)에 의해 $0 < 2a < a + b$이고, 순서의 (6)의 (ii)에 의해 $(a + b)^{-1} < (2a)^{-1}$이다. 양변에 $2$를 곱하면(순서의 (4)의 (i)) $2(b - a) < 1/a$이다.

$0 \le c < a$이고 $0 < a$이므로 $0 < c + a < 2a$이고(순서의 (2)의 (ii), (iv)), 같은 까닭으로 $(2a)^{-1} < (c + a)^{-1}$, 곧 $1/a < 2(a - c)$이다.

**한 칸의 차 (나).** $k$를 자연수라 하고 $a = \sqrt{k}$, $b = \sqrt{k+1}$로 두자. [[finite-sum-of-reals|실수의 유한 합]]의 (3)에 의해 $\sum_{m=1}^{k+1} 1/\sqrt{m} = \sum_{m=1}^{k} 1/\sqrt{m} + 1/b$이므로
$$
s_{k+1} - s_k = \frac{1}{b} - 2(b - a)
$$
이다((K1)–(K10)). (1)의 오른쪽 부등식을 $m = k + 1$에 쓰면 $1/b < 2(b - a)$이므로 $s_{k+1} < s_k$이다. 또 (가)에 의해 $2(b - a) = 2/(a + b)$이므로, 통분하면
$$
\begin{aligned}
s_k - s_{k+1} &= \frac{2}{a + b} - \frac{1}{b} \\
&= \frac{b - a}{b(a + b)}
\end{aligned}
$$
이고, 같은 방법으로
$$
\frac12\Bigl(\frac{1}{a} - \frac{1}{b}\Bigr) = \frac{b - a}{2ab}
$$
이다. $0 < a < b$이므로 $0 < 2ab < b(a + b)$이고(순서의 (4)의 (i)과 $2a < a + b$), 순서의 (6)의 (ii)에 의해 $\bigl(b(a + b)\bigr)^{-1} < (2ab)^{-1}$이다. $0 < b - a$를 곱하면(순서의 (4)의 (i))
$$
s_k - s_{k+1} < \frac12\Bigl(\frac{1}{\sqrt{k}} - \frac{1}{\sqrt{k+1}}\Bigr)
$$
이다.

**(2)** $s_1 = 1/\sqrt{1} - 2\sqrt{1} = 1 - 2 = -1$이다(제곱근의 (2)의 $\sqrt{1 \cdot 1} = 1$). $s_{N+1} < s_N$은 (나)이다. 따라서 $(s_N)$은 단조감소이다.

자연수 $N$마다 $t_N = s_N - 1/(2\sqrt{N})$으로 두고 $(t_N)$을 이 값으로 정한 수열이라 하자([[sequence|수열]]의 (1)). (나)의 마지막 부등식은 (K1)–(K10)과 순서의 (2)의 (ii)에 의해 $s_k - 1/(2\sqrt{k}) < s_{k+1} - 1/(2\sqrt{k+1})$, 곧 $t_k < t_{k+1}$과 같다. 따라서 $(t_N)$은 단조증가이고, $t_1 = -1 - \tfrac12 = -\tfrac32$이다. 수열의 (4)에 의해 모든 자연수 $N$에서 $-\tfrac32 = t_1 \le t_N$이고, $0 < 1/(2\sqrt{N})$이므로(제곱근의 (1), 순서의 (6)의 (i)) 순서의 (3)의 (i)에 의해 $t_N < s_N$이다. 따라서 $-\tfrac32 < s_N$이다(순서의 (1)의 (v)).

$(s_N)$은 단조감소이고 아래로 유계이므로 [[monotone-convergence-theorem|단조 수렴 정리]]의 (2)에 의해 수렴하고, 모든 자연수 $N$에서 $C_0 \le s_N$이다.

$0 < s_N - C_0$: $C_0 \le s_{N+1} < s_N$이므로 순서의 (1)의 (v)에 의해 $C_0 < s_N$이다.

$s_N - C_0 \le 1/(2\sqrt{N})$: $N$을 고정하자. $N \le M$인 모든 자연수 $M$에서 수열의 (4)에 의해 $t_N \le t_M$이고, 위에서 $t_M < s_M$이므로 $t_N \le s_M$이다. [[limits-preserve-inequalities|극한과 부등식]]의 (3)(어떤 번호 이상에서 성립하는 꼴)에 의해 $t_N \le C_0$, 곧 $s_N - 1/(2\sqrt{N}) \le C_0$이다. 양변에 $1/(2\sqrt{N}) - C_0$를 더하면(순서의 (2)) 원하는 부등식이다.

$C_0$의 범위: $N = 1$에서 $C_0 < s_1 = -1$이고, $s_1 - C_0 \le \tfrac12$에서 $-\tfrac32 \le C_0$이다. $C_0 < 0$이므로 [[absolute-value|절댓값]]의 (1)에 의해 $|C_0| = -C_0 \le \tfrac32$이고(순서의 (3)의 (iii)), $\tfrac32 \le 2$이다.

**(3)** $N \le z < N + 1$이고 $1 \le N$이므로 $0 < z$이다. 제곱근의 (2)에 의해 $\sqrt{N} \le \sqrt{z} < \sqrt{N+1}$이다(등호는 $z = N$일 때). 가운데 수를 $Q$로 쓰면 (K1)–(K10)에 의해
$$
Q = (s_N - C_0) - 2\bigl(\sqrt{z} - \sqrt{N}\bigr)
$$
이다. $0 \le 2(\sqrt{z} - \sqrt{N})$과 (2)에 의해 $Q \le s_N - C_0 \le 1/(2\sqrt{N})$이다. 또 $2(\sqrt{z} - \sqrt{N}) < 2(\sqrt{N+1} - \sqrt{N})$이고, (1)의 왼쪽 부등식을 $m = N$에 쓰면 이것은 $1/\sqrt{N}$보다 작으므로, (2)의 $0 < s_N - C_0$과 함께 $-1/\sqrt{N} < Q$이다(순서의 (2), (1)의 (v)).

따라서 $-1/\sqrt{N} < Q \le 1/(2\sqrt{N}) < 1/\sqrt{N}$이므로 $|Q| < 1/\sqrt{N}$이다([[absolute-value|절댓값]]의 (7)). 마지막으로 $1 \le N$이므로 $N + 1 \le 2N$이고 $z < 2N$이다. 제곱근의 (2)에 의해 $\sqrt{z} < \sqrt{2N} = \sqrt{2}\sqrt{N}$이고, 양변에 양수 $(\sqrt{z}\sqrt{N})^{-1}$을 곱하면(순서의 (6)의 (i), (4)의 (i)) $1/\sqrt{N} < \sqrt{2}/\sqrt{z}$이다.

**(4)** (2)에 의해 $(s_N)$은 단조감소이므로 수열의 (4)에 의해 $s_N \le s_1 = -1$이고, 양변에 $2\sqrt{N}$을 더하면 원하는 부등식이다. $N = 1$이면 양변이 모두 $1$이다.
:::

## 예시와 반례

:::example[N = 4 와 N = 100 으로 끼운 C₀]
$N = 4$이면
$$
\begin{aligned}
s_4 &= 1 + \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{3}} + \frac12 - 4 \\
&\approx -1.2155
\end{aligned}
$$
이므로, (2)에 의해 $s_4 - \tfrac14 \le C_0 < s_4$, 곧 대략 $-1.4655 \le C_0 < -1.2155$입니다. $N = 100$이면 같은 계산으로 $s_{100} \approx -1.41040$이고 $-1.46040 \le C_0 < -1.41040$쯤이 나옵니다. 실제 값은 $C_0 \approx -1.460355$로, 이 구간의 아래 끝에 가깝습니다. $s_N - C_0$이 $1/(2\sqrt{N})$에 거의 닿기 때문입니다($N = 100$에서 $0.04996$과 $0.05$). 근삿값은 프로그램으로 계산한 것입니다.
:::

:::example[정수 바로 아래에서 끊은 합]
(3)에서 $N = 3$, $z = 4 - 10^{-9}$으로 두면 합 $1 + 1/\sqrt{2} + 1/\sqrt{3}$은 $z = 3$일 때와 같지만 $2\sqrt{z}$는 거의 $4$입니다. 그래서
$$
\sum_{m=1}^{3} \frac{1}{\sqrt{m}} - 2\sqrt{z} - C_0 \approx -0.2552
$$
로 음수가 됩니다. $z = 4$로 넘어가면 항 $\tfrac12$가 더해져 같은 차가 약 $0.2448$로 뛰어오릅니다. 그래서 (3)의 오차는 $z$가 정수를 지날 때마다 부호가 바뀔 수 있고, 아래쪽 한계 $-1/\sqrt{N}$을 위쪽 한계 $1/(2\sqrt{N})$와 따로 두어야 합니다. 이 예에서 아래쪽 한계는 $-1/\sqrt{3} \approx -0.5774$입니다.
:::

:::example[(4)의 등호와 여유]
$N = 1$이면 (4)의 양변은 $1$로 같습니다. $N = 2$이면 왼쪽은 $1 + 1/\sqrt{2} \approx 1.7071$, 오른쪽은 $2\sqrt{2} - 1 \approx 1.8284$입니다. (2)에 의해 오른쪽과 왼쪽의 차 $-1 - s_N$은 $N$이 커지면서 $-1 - C_0 \approx 0.4604$로 늘어납니다.
:::

## 역사와 맥락

Metamath 의 형식 증명 데이터베이스 set.mm 은 이 합의 극한과 오차 어림을 정리로 두고, 디리클레 정리의 형식 증명 부분이 그 극한을 인용합니다. 그 주석은 이 극한이 리만 제타 함수의 $\tfrac12$에서의 값이고 약 $-1.46$이라고 적습니다. 이 강의는 제타 함수를 다루지 않고, 이 항목의 $C_0$은 위의 극한으로만 정해집니다.

## 확인 질문

:::check[$N = 1$에서 (2)가 주는 $C_0$의 범위는?]
$s_1 = -1$이므로 $0 < -1 - C_0 \le \tfrac12$, 곧 $-\tfrac32 \le C_0 < -1$입니다. (2)의 마지막 문장의 범위가 바로 이것입니다.
:::

:::check[(3)에 $N = 9$, $z = 9.5$를 넣으면 합 $\sum_{m=1}^{9} 1/\sqrt{m}$은 $2\sqrt{9.5} + C_0$에서 얼마나 떨어져 있습니까?]
(3)에 의해 차는 $-1/\sqrt{9} = -\tfrac13$보다 크고 $1/(2\sqrt{9}) = \tfrac16$ 이하입니다. 따라서 절댓값은 $\tfrac13$보다 작습니다.
:::
