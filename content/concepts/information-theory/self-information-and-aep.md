---
title: 정보량의 평균과 점근 등분배
title_en: The Asymptotic Equipartition Property
aliases: [점근 등분배, 점근 등분배 성질, 정보량의 평균, asymptotic equipartition property, AEP]
kind: theorem
proof: full
field: information-theory
msc: ["94A15", "60F05"]
level: undergrad
summary: 글자를 같은 분포에서 독립으로 n번 고른 열의 확률은 글자마다의 정보량의 합으로 적힌다. 약한 큰 수의 법칙에 의해 정보량의 평균은 엔트로피에서 δ 이상 벗어날 확률이 v/(nδ²) 이하이고, 따라서 열의 확률에 −ln 을 씌워 n 으로 나눈 값도 큰 확률로 엔트로피에 가깝다. v 는 정보량의 분산이다.
requires: [finite-set, number-of-elements-is-unique, number-of-functions, mathematical-induction, real-number-arithmetic, order-properties-of-reals, finite-product-of-reals, finite-sum-of-reals, sum-over-a-finite-set, natural-logarithm, exponential-function, laws-of-exponential-function, limit-is-unique, squeeze-lemma, discrete-probability-space, properties-of-probability, product-probability-space, random-variable-and-its-distribution, independent-random-variables, expectation, variance, weak-law-of-large-numbers, entropy-of-a-finite-distribution, bounds-of-entropy]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "3절 Theorem 3.5 와 그 증명, (3.25)–(3.27), Exercise 3.6 (p.34), (3.28) 앞 문장 (p.35); 3절의 보충 Laws of large numbers for i.i.d. variables, Theorem 3.8 의 (3.42)와 (3.43), (3.44) (p.36)"
    checked: original
    note: "증명의 길이 출처와 같다. 출처는 정보 함수 I_p(a) = log(1/p(a))(3.25)의 값 X_n(σ) = I_p(σ_n)(3.26)이 독립이고 같은 분포를 갖는다는 것에 약한 큰 수의 법칙을 써서 극한 (3.27)을 얻는다. 이 항목은 극한에 더해 자연수 n 하나에서의 어림 v/(nδ²)를 진술한다. 이 어림은 출처의 보충이 독립이고 같은 분포를 갖는 변수에 대해 적는 (3.42)를 정보량에 쓴 것이고, 출처는 (3.42)를 체비쇼프 부등식 (3.43)과 평균의 분산 (3.44)에서 얻는다. 출처의 I_p 는 p(a) = 0 이면 값이 정해지지 않고, 이 항목의 정보량은 그때 0 이므로 (5)에 pⁿ(x) > 0 이라는 조건을 적었다. 4절의 (4.39)(p.41)는 전형 집합의 확률이 1 − σ²/(Nε²) 이상이라는 꼴이고, 출처는 거기서 σ 를 p 에만 달린 상수라고 적는다. 이 항목의 v 가 그 σ² 의 구실을 한다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/aep.v:41 (aep_sigma2), 49 (V_mlog), 63–82 (sum_mlog_prod_sum_map_mlog), 87 (aep_bound), 107–128 (aep)"
    checked: original
    note: "출처는 −log P 의 분산 σ² 을 정하고(41, 49줄), n ≥ σ²/ε³ 이면 열의 확률이 양수이고 −(1/n) log Pⁿ 이 엔트로피에서 ε 이상 벗어나는 사건의 확률이 ε 이하임을 증명한다(107–109줄). 증명 안에서 σ²/(nε²) 꼴의 어림을 거친다(112줄). 이 항목의 (4)가 그 어림이다. 출처도 확률이 양수라는 조건을 적는다. 로그의 밑은 2 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$, $\operatorname{supp} p$, 엔트로피 $\operatorname{H}(p)$, 정보량 $\iota_p(a)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. 이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 곱 확률공간은 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이며, 서로 독립과 좌표 함수는 [[independent-random-variables|독립인 확률변수]]의 것이다. "따른다"는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고 $\operatorname{Var}$는 [[variance|분산]]의 것이다. 유한 합과 유한 곱은 [[finite-sum-of-reals|실수의 유한 합]]과 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, $\ln$과 $\exp$는 [[natural-logarithm|자연로그]]와 [[exponential-function|지수함수]]이다. $A$는 공집합이 아닌 유한집합이고 $p \in \operatorname{PM}(A)$이며 $n$은 자연수이다.

**길이 $n$인 열과 그 확률.** $\{1, \dots, n\}$에서 $A$로의 함수 전체의 집합 $A^{\{1, \dots, n\}}$을 $A^n$으로 쓰고, $x \in A^n$의 $i$에서의 값을 $x_i$로 쓴다. $x \in A^n$에서의 값이
$$
p^n(x) = p(x_1)\,p(x_2) \cdots p(x_n)
$$
인 함수를 $p^n : A^n \to \mathbb{R}$로 쓴다. 아래 (1)에 의해 $(A^n, p^n)$은 이산 확률공간이다. 그 확률을 $P^n$으로 쓴다.

**정보량의 분산.** 이산 확률공간 $(A, p)$ 위의 확률변수 $\iota_p$의 분산 $\operatorname{Var}(\iota_p)$를 이 항목에서 $v$로 쓴다.

다음이 성립한다. 아래에서 $\delta$는 양의 실수이다.

1. (곱 확률공간)
   - (i) $A^n$은 공집합이 아닌 유한집합이고, $(A^n, p^n)$은 $(A, p)$를 $n$개 곱한 곱 확률공간이다. 따라서 $p^n \in \operatorname{PM}(A^n)$이다.
   - (ii) $x \in A^n$에서 $p^n(x) > 0$인 것은 정확히 모든 $i$에서 $p(x_i) > 0$일 때이다. 곧 $\operatorname{supp} p^n$은 $\operatorname{supp} p$의 원소로 이루어진 길이 $n$인 열 전체의 집합 $(\operatorname{supp} p)^n$이다.
   - (iii) $x$에서의 값이 $x_i$인 좌표 함수 $Z_1, \dots, Z_n : A^n \to A$는 서로 독립이고 모두 $(A, p)$를 따른다.
2. (열의 확률과 정보량의 합) $x \in A^n$이고 $p^n(x) > 0$이면
   $$
   p^n(x) = \exp\Bigl(-\sum_{i=1}^{n} \iota_p(x_i)\Bigr)
   $$
   이고, 따라서
   $$
   -\frac{1}{n} \ln p^n(x) = \frac{1}{n} \sum_{i=1}^{n} \iota_p(x_i)
   $$
   이다.
3. (정보량의 분산) $v = \sum_{a \in A} p(a)\,(\iota_p(a) - \operatorname{H}(p))^2$이다. $v = 0$인 것은 정확히 모든 $a \in \operatorname{supp} p$에서 $p(a) = 1/|\operatorname{supp} p|$일 때이다.
4. (정보량의 평균) $x$에서의 값이 $\tfrac{1}{n} \sum_{i=1}^{n} \iota_p(x_i)$인 $A^n$ 위의 확률변수를 $J_n$으로 쓰면
   $$
   P^n(|J_n - \operatorname{H}(p)| \ge \delta) \le \frac{v}{n\delta^2}
   $$
   이다. 따라서 $\lim_{n \to \infty} P^n(|J_n - \operatorname{H}(p)| \ge \delta) = 0$이다.
5. (**점근 등분배**, asymptotic equipartition property) $p^n(x) > 0$이고
   $$
   \Bigl| -\frac{1}{n} \ln p^n(x) - \operatorname{H}(p) \Bigr| < \delta
   $$
   인 $x \in A^n$ 전체의 집합을 $E_n$이라 하면 $P^n(E_n) \ge 1 - v/(n\delta^2)$이고 $\lim_{n \to \infty} P^n(E_n) = 1$이다. 특히 $\lambda$가 양의 실수이고 $n \ge v/(\lambda\delta^2)$이면 $P^n(E_n) \ge 1 - \lambda$이다. 이 문턱은 $p$, $\delta$, $\lambda$로만 정해진다.
:::

:::english
$\operatorname{PM}(A)$, $\operatorname{supp} p$, the entropy $\operatorname{H}(p)$ and the self-information $\iota_p(a)$ are as in the entry on the entropy of a finite distribution. Discrete probability spaces, product probability spaces, mutual independence and coordinate functions, "follows", and $\operatorname{Var}$ are as in their entries. Finite sums and products are those of real numbers, and $\ln$ and $\exp$ are the natural logarithm and the exponential function. $A$ is a nonempty finite set, $p \in \operatorname{PM}(A)$, and $n$ is a natural number.

**Sequences of length $n$ and their probability.** We write $A^n$ for the set $A^{\{1, \dots, n\}}$ of all functions from $\{1, \dots, n\}$ to $A$, and $x_i$ for the value of $x \in A^n$ at $i$. The function $p^n : A^n \to \mathbb{R}$ has the value
$$
p^n(x) = p(x_1)\,p(x_2) \cdots p(x_n)
$$
at $x \in A^n$. By (1) below, $(A^n, p^n)$ is a discrete probability space; its probability is written $P^n$.

**Variance of the self-information.** In this entry $v$ denotes the variance $\operatorname{Var}(\iota_p)$ of the random variable $\iota_p$ on the discrete probability space $(A, p)$.

Below, $\delta$ is a positive real number.

1. (Product space)
   - (i) $A^n$ is a nonempty finite set, and $(A^n, p^n)$ is the product probability space of $n$ copies of $(A, p)$. Hence $p^n \in \operatorname{PM}(A^n)$.
   - (ii) For $x \in A^n$, $p^n(x) > 0$ exactly when $p(x_i) > 0$ for all $i$. That is, $\operatorname{supp} p^n$ is the set $(\operatorname{supp} p)^n$ of all sequences of length $n$ of elements of $\operatorname{supp} p$.
   - (iii) The coordinate functions $Z_1, \dots, Z_n : A^n \to A$, where $Z_i$ has the value $x_i$ at $x$, are mutually independent and all follow $(A, p)$.
2. (Probability of a sequence and sum of self-informations) If $x \in A^n$ and $p^n(x) > 0$, then
   $$
   p^n(x) = \exp\Bigl(-\sum_{i=1}^{n} \iota_p(x_i)\Bigr),
   $$
   and hence
   $$
   -\frac{1}{n} \ln p^n(x) = \frac{1}{n} \sum_{i=1}^{n} \iota_p(x_i).
   $$
3. (Variance of the self-information) $v = \sum_{a \in A} p(a)\,(\iota_p(a) - \operatorname{H}(p))^2$. We have $v = 0$ exactly when $p(a) = 1/|\operatorname{supp} p|$ for all $a \in \operatorname{supp} p$.
4. (Average of the self-information) Write $J_n$ for the random variable on $A^n$ whose value at $x$ is $\tfrac{1}{n} \sum_{i=1}^{n} \iota_p(x_i)$. Then
   $$
   P^n(|J_n - \operatorname{H}(p)| \ge \delta) \le \frac{v}{n\delta^2},
   $$
   and hence $\lim_{n \to \infty} P^n(|J_n - \operatorname{H}(p)| \ge \delta) = 0$.
5. (**Asymptotic equipartition property**) Let $E_n$ be the set of all $x \in A^n$ with $p^n(x) > 0$ and
   $$
   \Bigl| -\frac{1}{n} \ln p^n(x) - \operatorname{H}(p) \Bigr| < \delta.
   $$
   Then $P^n(E_n) \ge 1 - v/(n\delta^2)$ and $\lim_{n \to \infty} P^n(E_n) = 1$. In particular, if $\lambda$ is a positive real number and $n \ge v/(\lambda\delta^2)$, then $P^n(E_n) \ge 1 - \lambda$. This threshold is determined by $p$, $\delta$ and $\lambda$ alone.
:::

## 직관

긴 글을 한 글자씩 읽어 가며 글자마다 놀란 정도를 적는다고 합시다. 자주 나오는 글자에는 조금, 드문 글자에는 많이 놀랍니다. 글 전체의 놀라움은 글자마다의 놀라움을 더한 것이고, 글이 길어지면 한 글자에 돌아가는 평균은 대체로 일정한 값에 가까워집니다. 그 값이 엔트로피입니다.

(2)는 이 말을 식으로 옮긴 것입니다. 독립인 글자들의 확률은 곱해지므로 $-\ln$을 씌우면 더해집니다. 그러면 확률의 곱에 관한 물음이 확률변수의 합에 관한 물음이 되고, 합에 대해서는 약한 큰 수의 법칙이 있습니다. (5)는 $n$이 클 때 길이가 $n$인 열을 뽑으면 그 열의 확률이 큰 확률로 $\exp(-n(\operatorname{H}(p) + \delta))$과 $\exp(-n(\operatorname{H}(p) - \delta))$ 사이에 있다는 뜻입니다.

독립이라는 가정은 확률이 곱으로 적힌다는 (2)와, 큰 수의 법칙을 쓰는 (4)에서 모두 쓰입니다. (5)는 열의 확률이 모두 거의 같다고 말하지 않습니다. $n$으로 나눈 뒤의 값이 $\operatorname{H}(p)$에 가깝다는 말이고, 그렇지 않은 열도 남아 있을 수 있습니다.

## 증명

:::idea
확률이 양수인 열에서 $-\ln p^n(x)$는 글자마다의 정보량의 합이다. 좌표 함수에 $\iota_p$를 합성한 확률변수들은 서로 독립이고 같은 분포를 가지며 평균이 $\operatorname{H}(p)$, 분산이 $v$이므로 약한 큰 수의 법칙을 쓴다.
:::

:::hint
$x$의 앞 $k$글자의 확률의 곱을 $k$에 대한 귀납법으로 $\exp$로 적는다.
:::

:::hint
(4)에서 (5)로 갈 때는 $p^n(x) = 0$인 열을 뺀다. 그런 열 전체의 확률은 $0$이다.
:::

:::proof
[[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (5)"처럼, [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 번호를 "큰 수의 법칙의 (3)"처럼 쓴다. $h = \operatorname{H}(p)$로 줄여 쓴다.

**(1)의 증명.** [[number-of-functions|함수의 개수]]의 (3)에 의해 $A^n$은 유한집합이고, $a \in A$를 잡으면 모든 값이 $a$인 열이 $A^n$의 원소이다. 곱 확률공간의 정의에서 모든 $\Omega_i$를 $A$로, 모든 $m_i$를 $p$로 두면 그 표본공간은 $A^n$이고 확률 질량 함수는 $p^n$이다. 따라서 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (3)에 의해 $(A^n, p^n)$은 이산 확률공간이고 $p^n \in \operatorname{PM}(A^n)$이다. (ii) $p$의 값은 $0$ 이상이고 $p^n(x) \ge 0$이다. [[finite-product-of-reals|실수의 유한 곱]]의 (5)에 의해 $p^n(x) \ne 0$인 것은 정확히 모든 $i$에서 $p(x_i) \ne 0$일 때이다. (iii)은 [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)이다.

**(2)의 증명.** (1)의 (ii)에 의해 모든 $i$에서 $p(x_i) > 0$이므로 $\iota_p(x_i) = -\ln p(x_i)$이고, [[exponential-function|지수함수]]의 (1)에 의해 $p(x_i) = \exp(-\iota_p(x_i))$이다. $1 \le k \le n$인 모든 정수 $k$에서
$$
p(x_1) \cdots p(x_k) = \exp\Bigl(-\sum_{i=1}^{k} \iota_p(x_i)\Bigr)
$$
임을 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 1$이면 방금 본 식이다. $k < n$이고 $k$에서 성립하면, 유한 곱의 (1)과 [[finite-sum-of-reals|실수의 유한 합]]의 (3), [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 양변에 $p(x_{k+1}) = \exp(-\iota_p(x_{k+1}))$을 곱해 $k + 1$에서의 식을 얻는다. $k = n$으로 두면 첫 식이고, 양변에 $\ln$을 씌우고 $-n^{-1}$을 곱하면 둘째 식이다.

**(3)의 증명.** $A$가 유한집합이므로 [[variance|분산]]의 (1)의 (ii)에 의해 $\iota_p$의 분산이 있고, 엔트로피 항목의 (5)에 의해 $(A, p)$ 위의 $\iota_p$의 기댓값은 $h$이다. 분산의 정의와 [[expectation|기댓값]]의 (3)의 (iii)에 의해 첫 식을 얻는다.

$v = 0$이면 분산의 (4)의 (i)에 의해 모든 $a \in \operatorname{supp} p$에서 $\iota_p(a) = h$, 곧 $p(a) = \exp(-h)$이다. $\operatorname{supp} p$에서 $p$의 값이 모두 같고 그 합이 $1$이므로([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii), (4)의 (iv)) 그 값은 $1/|\operatorname{supp} p|$이다. 거꾸로 $\operatorname{supp} p$의 모든 점에서 $p(a) = 1/|\operatorname{supp} p|$이면 그 점에서 $\iota_p(a) = \ln |\operatorname{supp} p|$이고, [[bounds-of-entropy|엔트로피의 범위]]의 (3)에 의해 이 값은 $h$이다. 다시 분산의 (4)의 (i)에 의해 $v = 0$이다.

**(4)의 증명.** 자연수 $n$마다 큰 수의 법칙의 $(\Omega_n, m_n)$을 $(A^n, p^n)$으로, $X_{n,i}$를 $\iota_p(Z_i)$, 곧 $x$에서의 값이 $\iota_p(x_i)$인 확률변수로 둔다. (1)의 (iii)과 독립인 확률변수의 (4)의 (ii)에 의해 $X_{n,1}, \dots, X_{n,n}$은 서로 독립이고, 같은 항목의 (4)의 (i)에 의해 쌍마다 독립이다.

$(T, \nu)$를 $(A, p)$ 위의 확률변수 $\iota_p$의 값의 집합 $\iota_p(A)$와 그 분포라 하자. $A$에서 $A$로의 항등함수는 $(A, p)$를 따르므로, 분포의 (5)의 (ii)에 의해 $Z_i$와 항등함수는 같은 분포를 갖고, (6)에 의해 $\iota_p(Z_i)$와 $\iota_p$도 같은 분포를 갖는다. 그러므로 (5)의 (i)에 의해 모든 $X_{n,i}$가 $(T, \nu)$를 따른다. $\iota_p$의 분산이 있으므로 분산의 (5)에 의해 $\sum_{t \in T} t^2\,\nu(t) < \infty$이고, 큰 수의 법칙의 (3)의 $\mu$와 $v$는 $\iota_p$의 기댓값 $h$와 분산 $v$이다. 그 항목의 $\overline{S}_n$은 $J_n$이므로 큰 수의 법칙의 (3)이 두 결론을 준다.

**(5)의 증명.** $G_n = \{|J_n - h| < \delta\}$로 두자. (2)에 의해 $E_n = G_n \cap \operatorname{supp} p^n$이다. $\operatorname{supp} p^n$ 밖에서 $p^n$의 값은 $0$이므로 [[properties-of-probability|확률의 기본 성질]]의 (9)에 의해 $P^n(\operatorname{supp} p^n) = 1$이다. 같은 항목의 (4)와 (1), (2)에 의해
$$
\begin{aligned}
P^n(G_n) &\ge P^n(E_n) \\
&\ge P^n(G_n) + 1 - 1 \\
&= P^n(G_n), \\
P^n(G_n) &= 1 - P^n(|J_n - h| \ge \delta) \\
&\ge 1 - \frac{v}{n\delta^2}
\end{aligned}
$$
이다. 곧 $P^n(E_n) = P^n(G_n)$이고, 큰 수의 법칙의 (3)에 의해 이 수열은 $1$로 수렴한다. $n \ge v/(\lambda\delta^2)$이면 $v/(n\delta^2) \le \lambda$이므로 끝 문장이 따른다.
:::

## 예시와 반례

:::example[두 글자의 확률이 9/10와 1/10인 경우]
$A = \{0, 1\}$, $p(0) = 9/10$, $p(1) = 1/10$이라 합시다. 정보량은 $\iota_p(0) = \ln(10/9) \approx 0.1054$, $\iota_p(1) = \ln 10 \approx 2.3026$이고 $\operatorname{H}(p) \approx 0.3251$입니다. $1$이 $k$번 나오는 $x \in A^n$에서
$$
\begin{aligned}
&-\frac{1}{n} \ln p^n(x) \\
&= \ln \frac{10}{9} + \frac{k}{n} \ln 9 \\
&= \operatorname{H}(p) + \Bigl( \frac{k}{n} - \frac{1}{10} \Bigr) \ln 9
\end{aligned}
$$
입니다. $1$의 비율이 $1/10$에 가까운 열일수록 이 값이 엔트로피에 가깝습니다. 분산은 $v = \frac{9}{100}(\ln 9)^2 \approx 0.4345$입니다. $\delta = 0.1$, $\lambda = 0.05$이면 (5)의 문턱은 약 $869.003$이므로 $n \ge 870$이면 $P^n(E_n) \ge 0.95$입니다.
:::

:::example[균등 분포]
$p$가 $A$ 위의 균등 분포이면 모든 $x \in A^n$에서 $\frac{1}{n} \sum_{i=1}^{n} \iota_p(x_i) = \ln |A| = \operatorname{H}(p)$입니다. $v = 0$이고, 모든 $n$과 $\delta$에서 $E_n = A^n$입니다. $|A| = 1$이면 열이 하나뿐이고 엔트로피는 $0$입니다.
:::

:::counterexample[확률이 0인 글자가 섞인 열에서 (2)의 식]
$A = \{a, b, c\}$, $p(a) = p(b) = 1/2$, $p(c) = 0$이라 합시다. $x = (a, c)$이면 $\iota_p(a) + \iota_p(c) = \ln 2 + 0$이므로 $\exp(-\ln 2) = 1/2$이지만 $p^2(x) = 0$입니다. 정보량의 값 $0$은 확률이 $1$인 글자와 확률이 $0$인 글자에서 함께 나오므로, 정보량의 합만 보고는 열의 확률을 알 수 없습니다. (2)의 $p^n(x) > 0$이라는 가정을 빼면 안 됩니다.
:::

:::counterexample[같은 글자만 되풀이한 열]
위의 9/10와 1/10인 분포에서 모든 글자가 $0$인 열은 어느 $n$에서나 $-\frac{1}{n} \ln p^n(x) = \ln(10/9) \approx 0.1054$입니다. $n$을 키워도 $\operatorname{H}(p) \approx 0.3251$에 가까워지지 않습니다. (5)는 그런 열을 모두 모은 집합의 확률이 작다는 말이지, 열 하나하나에 관한 말이 아닙니다.
:::

## 확인 질문

:::check[$\delta$를 절반으로 줄이면 (5)의 문턱 $v/(\lambda\delta^2)$는 몇 배가 되는가? $\lambda$를 절반으로 줄이면 어떤가?]
$\delta$를 절반으로 줄이면 네 배, $\lambda$를 절반으로 줄이면 두 배가 됩니다. $v = 0$이면 문턱이 $0$이어서 모든 자연수 $n$에서 $P^n(E_n) = 1$입니다.
:::

:::check[$\operatorname{H}(p) = 0$이면 (5)는 무엇을 말하는가?]
[[bounds-of-entropy|엔트로피의 범위]]의 (1)에 의해 $p(c) = 1$인 글자 $c$가 있습니다. 확률이 양수인 열은 $(c, \dots, c)$ 하나이고 그 확률은 $1$이므로 $-\frac{1}{n} \ln p^n(x) = 0$입니다. 모든 $n$과 $\delta$에서 $E_n = \{(c, \dots, c)\}$이고 $P^n(E_n) = 1$입니다.
:::
