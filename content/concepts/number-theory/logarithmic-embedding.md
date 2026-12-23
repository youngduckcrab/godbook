---
title: 가역원의 로그 매장
title_en: The Logarithmic Embedding of the Unit Group
aliases: [로그 매장, 로그 사상, Lg_K, logarithmic embedding, log map, logarithmic space, 가역원의 로그 격자]
kind: theorem
field: number-theory
msc: ["11R27", "11H06"]
level: undergrad
summary: "수체의 정수환의 가역원에 매장의 값의 절댓값의 로그를 좌표로 하는 점을 대응시킨다. 이 함수는 곱을 합으로 바꾸는 준동형이고, 핵은 1의 거듭제곱근 전체이며, 상은 좌표의 합이 0 인 r + s − 1 차원 부분공간 안의 이산 부분군이다."
requires: [number-field, embeddings-of-a-number-field, ring-of-integers-of-a-number-field, norm-and-trace-in-a-number-field, units-of-a-number-field, signature-of-a-number-field, algebraic-integers-with-bounded-conjugates, roots-of-unity-in-a-number-field, natural-logarithm, laws-of-logarithm, modulus-of-complex-number, real-function-space, euclidean-metric-on-rn, compact-metric-closed-and-bounded, discrete-subgroup-has-basis, subspace, dimension, dimension-of-subspace, linear-independence, group-homomorphism, homomorphism-kernel-and-image, power-in-a-group, quadratic-field, fundamental-unit-of-real-quadratic-field, complex-field]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "8.1절 The Group of Units, 로그 사상의 정의와 Lemma 8.1.6, Lemma 8.1.7, Lemma 8.1.8 p.89, Lemma 8.1.9 p.90; 8.2.2절 Examples with Various Signatures, pp.94–97"
    checked: original
    note: "출처의 로그 사상은 좌표마다 log |σ_i(a)| 이고 실매장이 아닌 매장에도 2 를 곱하지 않는다. 그래서 상이 놓이는 초평면이 x₁ + ⋯ + x_r + 2x_{r+1} + ⋯ + 2x_{r+s} = 0 이다(Lemma 8.1.6). 이 항목은 r 보다 큰 번호의 좌표에 2 를 곱해 좌표의 합이 0 이 되게 한다. (2)가 Lemma 8.1.6, (3)이 Lemma 8.1.7 과 Lemma 8.1.8, (4)가 Lemma 8.1.9 에 해당한다. 95쪽은 삼차체 Q(∛2) 의 가역원의 상이 직선 x₁ + 2x₂ = 0 위에 놓이는 것을 수치로 보인다. '유형이 (1, 1)인 수체'와 같은 체이고, 가역원도 같은 a − 1 이다. 2 를 곱하지 않은 좌표이므로 '2 를 곱하지 않으면 합이 0 이 아니다'와 같은 수가 나온다. 이어서 −1 의 상이 0 임을 계산하고, 유형이 (0, 3), (3, 0), (0, 5)인 수체에서도 가역원의 상을 계산한다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "17장 Structure of the Group of Units in a Number Ring, Theorem 102 의 증명 pp.106–110, 특히 Claim 1 과 Claim 2 pp.107–108, logarithm space p.109; Scholium on the Logarithm Space 와 Theorem 105 p.118; Proposition 97 p.102"
    checked: original
    note: "출처는 켤레 n개 모두의 절댓값의 로그를 좌표로 하는 벡터 전체의 집합을 logarithm space 라 부른다. 실수가 아닌 켤레는 짝이 되는 두 좌표로 들어가므로 이 항목처럼 2 를 곱하지 않는다. Claim 2 의 증명(p.108)은 노름의 절댓값이 1 이라는 등식에 로그를 취해 실수가 아닌 켤레의 짝에 2 가 곱해진 합이 0 임을 얻는데, (2)와 같은 등식이다. 이것으로 처음 r + s − 1 개의 좌표만으로 일차독립을 따진다. 118쪽은 이 대응이 준동형이고 핵이 1의 거듭제곱근 전체라는 것을 적는다. (1), (3)과 같은 내용이다. Proposition 97 의 체와 가역원 1 + √2 는 'ℚ(√2) 의 가역원'에도 나온다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Units/DirichletTheorem.lean:80–86, logEmbedding; :92–98, sum_logEmbedding_component; :111–123, logEmbedding_eq_zero_iff; :125–128, logEmbedding_ker; :176–195, unitLattice_inter_ball_finite; Mathlib/NumberTheory/NumberField/Units/Basic.lean:137–141, sum_mult_mul_log"
    checked: original
    note: "출처는 실매장이 아닌 자리에 mult = 2 를 곱하고, 자리 하나를 빼서 r + s − 1 개의 좌표만 쓴다. 뺀 좌표는 합이 0 이라는 등식으로 정해진다. sum_mult_mul_log 는 자리 하나를 빼기 전의 이 등식이고 (2)와 같다. 이 항목은 빼지 않고 합이 0 인 부분공간 안에서 말한다. 이산이라는 것의 증명은 매장의 값이 유계인 정수환의 원소가 유한 개라는 것을 쓰는 점에서 (4)의 증명과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, 매장은 [[embeddings-of-a-number-field|수체의 매장]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 가역원군 $\mathcal{O}_K^{\times}$는 [[units-of-a-number-field|수체의 정수환의 가역원]], 매장의 유형 $(r, s)$와 유형에 맞춘 매장의 열은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], $\mu(K)$는 [[roots-of-unity-in-a-number-field|수체 안의 1의 거듭제곱근]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]], $\mathbb{R}^m$은 [[real-function-space|실숫값 함수의 공간]], 이산 부분군은 [[discrete-subgroup-has-basis|이산 부분군의 기저]]의 것이다. $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], $\iota$와 $\operatorname{Re}$는 [[complex-field|복소수체]], 정수 지수의 거듭제곱은 [[power-in-a-group|군의 거듭제곱]]의 것이다.

**설정.** $K$는 매장의 유형이 $(r, s)$인 수체이며, $\sigma_1, \dots, \sigma_{r+s}$는 유형에 맞춘 $K$의 매장의 열이다. 이 열은 하나 정해 둔다. $\rho = r + s - 1$로 둔다. $\rho$는 $0$ 이상인 정수이다.

**로그 매장.** $u \in \mathcal{O}_K^{\times}$에 대하여 $\mathbb{R}^{r+s}$의 점 $\operatorname{Lg}_K(u)$를 다음과 같이 정한다. $i$번째 좌표는 $1 \le i \le r$이면 $\ln|\sigma_i(u)|$이고, $r < i \le r + s$이면 $2\ln|\sigma_i(u)|$이다. 함수 $\operatorname{Lg}_K : \mathcal{O}_K^{\times} \to \mathbb{R}^{r+s}$를 (이 매장의 열이 정하는) $K$의 **로그 매장**(logarithmic embedding)이라 한다. 이름과 달리 단사인 것은 아니다. 어디까지 단사인지는 아래 (3)이 말한다.

**합이 0 인 부분공간.** 좌표의 합이 $0$인 $\mathbb{R}^{r+s}$의 점 전체의 집합을 $\mathsf{W}_K$로 쓴다.
$$
\begin{aligned}
\mathsf{W}_K = \{&x \in \mathbb{R}^{r+s} : \\
&x_1 + \cdots + x_{r+s} = 0\}
\end{aligned}
$$

다음이 성립한다. 아래에서 $u, v \in \mathcal{O}_K^{\times}$이다.

1. (준동형) $\operatorname{Lg}_K(uv) = \operatorname{Lg}_K(u) + \operatorname{Lg}_K(v)$이다. 곧 $\operatorname{Lg}_K$는 $\mathcal{O}_K^{\times}$에서 덧셈군 $\mathbb{R}^{r+s}$로의 군 준동형이다. $\operatorname{Lg}_K(1) = 0$이고, 모든 정수 $k$에서 $\operatorname{Lg}_K(u^k) = k\operatorname{Lg}_K(u)$이다.
2. (상이 놓이는 곳) $\operatorname{Lg}_K(u) \in \mathsf{W}_K$이다. $\mathsf{W}_K$는 $\mathbb{R}^{r+s}$의 부분공간이고 $\dim \mathsf{W}_K = \rho$이다.
3. (핵) $\operatorname{Lg}_K(u) = 0$인 것은 정확히 $u \in \mu(K)$일 때이다. $\operatorname{Lg}_K(u) = \operatorname{Lg}_K(v)$인 것은 정확히 $u = \zeta v$인 $\zeta \in \mu(K)$가 있을 때이다.
4. (이산)
   - (i) $B$가 $0$ 이상인 실수이면, $\operatorname{Lg}_K(u)$의 모든 좌표의 절댓값이 $B$ 이하인 $u \in \mathcal{O}_K^{\times}$는 유한 개이다.
   - (ii) $\operatorname{Lg}_K(\mathcal{O}_K^{\times})$는 $\mathbb{R}^{r+s}$의 이산 부분군이다.
5. (열을 바꾸면) $\sigma'_1, \dots, \sigma'_{r+s}$도 유형에 맞춘 $K$의 매장의 열이고 $\operatorname{Lg}'_K$가 이 열이 정하는 로그 매장이라 하자. 그러면 $\{1, \dots, r\}$을 $\{1, \dots, r\}$로, $\{r + 1, \dots, r + s\}$를 $\{r + 1, \dots, r + s\}$로 옮기는 전단사 $\pi : \{1, \dots, r + s\} \to \{1, \dots, r + s\}$가 있어, 모든 $u$와 모든 $i$에서 $\operatorname{Lg}'_K(u)$의 $i$번째 좌표는 $\operatorname{Lg}_K(u)$의 $\pi(i)$번째 좌표이다.
6. (차수가 $1$이거나 $2$일 때) $d$는 $1$이 아닌 제곱 인수가 없는 정수이다.
   - (i) $K = \iota(\mathbb{Q})$이거나 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이고 $d < 0$이면, $\rho = 0$이고 $\mathsf{W}_K = \{0\}$이며 모든 $u$에서 $\operatorname{Lg}_K(u) = 0$이다.
   - (ii) $K = \iota(\mathbb{Q})(\sqrt{d})$이고 $d > 0$이면 $\rho = 1$이고, $i_K$를 앞에 둔 열에 대하여
     $$
     \begin{aligned}
     &\operatorname{Lg}_K(u) \\
     &\ = (\ln|\operatorname{Re} u|, \\
     &\qquad -\ln|\operatorname{Re} u|)
     \end{aligned}
     $$
     이다.
:::

:::english
Number fields and their degrees, embeddings, the ring of integers $\mathcal{O}_K$, the norm $\operatorname{Nm}_K$, the unit group $\mathcal{O}_K^{\times}$, the signature $(r, s)$, sequences of embeddings adapted to the signature, and $\mu(K)$ are as in the corresponding entries. So are the natural logarithm $\ln$, the space $\mathbb{R}^m$, discrete subgroups, the modulus $|z|$, $\iota$ and $\operatorname{Re}$, and powers with integer exponents.

**Setting.** $K$ is a number field of signature $(r, s)$, and $\sigma_1, \dots, \sigma_{r+s}$ is a sequence of embeddings of $K$ adapted to the signature. We fix one such sequence. Put $\rho = r + s - 1$, an integer that is at least $0$.

**The logarithmic embedding.** For $u \in \mathcal{O}_K^{\times}$ the point $\operatorname{Lg}_K(u)$ of $\mathbb{R}^{r+s}$ is defined as follows. Its $i$th coordinate is $\ln|\sigma_i(u)|$ if $1 \le i \le r$, and $2\ln|\sigma_i(u)|$ if $r < i \le r + s$. The function $\operatorname{Lg}_K : \mathcal{O}_K^{\times} \to \mathbb{R}^{r+s}$ is called the **logarithmic embedding** of $K$ (determined by this sequence of embeddings). In spite of its name it is not injective; (3) below says how far it is from being so.

**The subspace of sum zero.** The set of all points of $\mathbb{R}^{r+s}$ whose coordinates add up to $0$ is written $\mathsf{W}_K$.

The following hold. Here $u, v \in \mathcal{O}_K^{\times}$.

1. (A homomorphism) $\operatorname{Lg}_K(uv) = \operatorname{Lg}_K(u) + \operatorname{Lg}_K(v)$. That is, $\operatorname{Lg}_K$ is a group homomorphism from $\mathcal{O}_K^{\times}$ to the additive group $\mathbb{R}^{r+s}$. We have $\operatorname{Lg}_K(1) = 0$, and $\operatorname{Lg}_K(u^k) = k\operatorname{Lg}_K(u)$ for every integer $k$.
2. (Where the image lies) $\operatorname{Lg}_K(u) \in \mathsf{W}_K$. The set $\mathsf{W}_K$ is a subspace of $\mathbb{R}^{r+s}$ and $\dim \mathsf{W}_K = \rho$.
3. (The kernel) $\operatorname{Lg}_K(u) = 0$ exactly when $u \in \mu(K)$. We have $\operatorname{Lg}_K(u) = \operatorname{Lg}_K(v)$ exactly when there is $\zeta \in \mu(K)$ with $u = \zeta v$.
4. (Discreteness)
   - (i) If $B$ is a real number with $B \ge 0$, there are finitely many $u \in \mathcal{O}_K^{\times}$ such that every coordinate of $\operatorname{Lg}_K(u)$ has absolute value at most $B$.
   - (ii) $\operatorname{Lg}_K(\mathcal{O}_K^{\times})$ is a discrete subgroup of $\mathbb{R}^{r+s}$.
5. (Changing the sequence) Let $\sigma'_1, \dots, \sigma'_{r+s}$ be another sequence of embeddings of $K$ adapted to the signature, and let $\operatorname{Lg}'_K$ be the logarithmic embedding it determines. Then there is a bijection $\pi : \{1, \dots, r + s\} \to \{1, \dots, r + s\}$, mapping $\{1, \dots, r\}$ to $\{1, \dots, r\}$ and $\{r + 1, \dots, r + s\}$ to $\{r + 1, \dots, r + s\}$, such that for every $u$ and every $i$ the $i$th coordinate of $\operatorname{Lg}'_K(u)$ is the $\pi(i)$th coordinate of $\operatorname{Lg}_K(u)$.
6. (Degree $1$ or $2$) Let $d$ be a squarefree integer other than $1$.
   - (i) If $K = \iota(\mathbb{Q})$, or if $K$ is the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$ with $d < 0$, then $\rho = 0$, $\mathsf{W}_K = \{0\}$, and $\operatorname{Lg}_K(u) = 0$ for every $u$.
   - (ii) If $K = \iota(\mathbb{Q})(\sqrt{d})$ with $d > 0$, then $\rho = 1$, and for the sequence beginning with $i_K$ we have $\operatorname{Lg}_K(u) = (\ln|\operatorname{Re} u|,\ -\ln|\operatorname{Re} u|)$.
:::

## 직관

가역원들은 곱셈으로 군을 이룹니다. 곱셈군을 격자와 비교하려면 곱셈을 덧셈으로 바꾸어야 하고, 그 일을 로그가 합니다. 매장의 값의 절댓값에 로그를 씌워 좌표로 늘어놓으면 곱이 벡터의 합이 됩니다.

실매장이 아닌 매장에 $2$를 곱하는 까닭은 노름에 있습니다. 노름은 매장의 값을 모두 곱한 것인데, 실매장이 아닌 $\sigma$와 켤레를 취한 매장 $\overline{\sigma}$의 값은 절댓값이 같으므로 그 절댓값이 두 번 곱해집니다. $2$를 곱해 두면 좌표의 합이 $\ln|\operatorname{Nm}_K(u)|$가 되고, 가역원의 노름은 $1$이거나 $-1$이므로 합은 $0$입니다. 그래서 상은 $\mathbb{R}^{r+s}$ 전체가 아니라 차원이 하나 작은 $\mathsf{W}_K$ 안에 놓입니다.

이 함수가 잊는 것은 $1$의 거듭제곱근뿐입니다. 절댓값만 보기 때문입니다. 상이 이산이라는 것은 매장의 값이 유계인 정수환의 원소가 유한 개라는 것을 로그로 옮긴 말입니다. 로그의 좌표가 유계이면 절댓값도 유계입니다.

## 증명

:::idea
(1)과 (2)는 로그의 성질과 노름의 공식을 옮긴 것이다. (3)은 수체 안의 1의 거듭제곱근의 판정이고, (4)는 매장의 값이 유계인 원소가 유한 개라는 정리에서 나온다.
:::

:::hint
좌표의 합을 로그 하나로 모으면 로그 안에는 무엇이 남는가?
:::

:::hint
좌표의 절댓값이 $B$ 이하이면 $|\sigma_i(u)|$는 어떤 수 이하인가? 그런 정수환의 원소는 몇 개인가?
:::

:::proof
$u \in \mathcal{O}_K^{\times}$이면 $u \ne 0$이므로 모든 $i$에서 $\sigma_i(u) \ne 0$이고 $|\sigma_i(u)| > 0$이다(수체의 매장의 (1)의 (i), 복소수의 절댓값의 (1)). 따라서 좌표가 모두 정해진다.

**(1)** $|\sigma_i(uv)| = |\sigma_i(u)|\,|\sigma_i(v)|$이므로([[modulus-of-complex-number|복소수의 절댓값]]의 (3)) [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 좌표마다 등식이 성립한다. 나머지는 [[group-homomorphism|군 준동형]]의 (1)과 (3)이다.

**(2)** $L_i$를 $\operatorname{Lg}_K(u)$의 $i$번째 좌표라 하고, $i \le r$이면 $a_i = |\sigma_i(u)|$, $i > r$이면 $a_i = |\sigma_i(u)|^2$으로 두자. 로그의 성질의 (3)에 의해 $L_i = \ln a_i$이다. 로그의 성질의 (1)을 되풀이해 쓰면
$$
L_1 + \cdots + L_{r+s} = \ln(a_1 \cdots a_{r+s})
$$
이고, 오른쪽은 $\ln|\operatorname{Nm}_K(u)|$이다(매장의 유형과 판별식의 부호의 (4)). $|\operatorname{Nm}_K(u)| = 1$이므로(수체의 정수환의 가역원의 (1)) 합은 $0$이다.

$\mathsf{W}_K$는 영벡터를 품고 합과 스칼라배에 닫혀 있으므로 [[subspace|부분공간]]이다. $m = r + s$라 하고, $e_1, \dots, e_m$을 $\mathbb{R}^m$의 표준기저라 하자. $1 \le i \le m - 1$에서 $f_i = e_i - e_m$은 $\mathsf{W}_K$에 속한다. $x_1 f_1 + \cdots + x_{m-1} f_{m-1}$의 $i$번째 좌표는 $i \le m - 1$에서 $x_i$이므로 $f_1, \dots, f_{m-1}$은 [[linear-independence|일차독립]]이다($m = 1$이면 빈 열이다). [[dimension-of-subspace|부분공간의 차원]]의 (4)와 (5)에 의해 $m - 1 \le \dim \mathsf{W}_K$이고, 같은 항목의 (2)에 의해 $\dim \mathsf{W}_K \le m$이다([[dimension|차원]]의 (4)). $e_m \notin \mathsf{W}_K$이므로 $\mathsf{W}_K \ne \mathbb{R}^m$이고, 부분공간의 차원의 (3)에 의해 $\dim \mathsf{W}_K \ne m$이다. 따라서 $\dim \mathsf{W}_K = m - 1 = \rho$이다.

**(3)** $x > 0$일 때 $\ln x = 0$인 것은 정확히 $x = 1$일 때이다([[natural-logarithm|자연로그]]의 (1)과 (3)). 따라서 $\operatorname{Lg}_K(u) = 0$인 것은 정확히 모든 $i$에서 $|\sigma_i(u)| = 1$일 때이고, 이것은 [[roots-of-unity-in-a-number-field|수체 안의 1의 거듭제곱근]]의 (3)의 (i)에 의해 $u \in \mu(K)$라는 것과 같다. 둘째 문장은 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)에서 나온다.

**(4)** (i) 로그의 성질의 (5)에 의해 실수 $C > 0$이 있어 $C < x$인 모든 $x$에서 $B < \ln x$이다. $\operatorname{Lg}_K(u)$의 좌표의 절댓값이 모두 $B$ 이하이면 모든 $i$에서 $\ln|\sigma_i(u)| \le B$이다. $i > r$일 때는 $2\ln|\sigma_i(u)| \le B$이고 $B \ge 0$이므로 그렇다. 따라서 모든 $i$에서 $|\sigma_i(u)| \le C$이다. [[algebraic-integers-with-bounded-conjugates|매장의 값이 유계인 대수적 정수]]의 (1)과 (4)에 의해 이런 $u$는 유한 개이다.

(ii) 상은 부분군이다(준동형의 핵과 상의 (4)). $D \subseteq \mathbb{R}^{r+s}$가 유계집합이라 하자. [[compact-metric-closed-and-bounded|거리공간의 유계]]의 (1)의 (ii)에 의해 $D$의 모든 점이 영벡터에서 거리 $B$ 안에 있는 $B > 0$이 있고, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)에 의해 $D$의 점의 좌표는 모두 절댓값이 $B$ 이하이다. $D$에 드는 상의 원소는 (i)의 유한 개의 $u$의 값이므로 유한 개이다.

**(5)** 열의 정의에 의해 $\sigma'_1, \dots, \sigma'_r$과 $\sigma_1, \dots, \sigma_r$은 모두 실매장 전체를 겹치지 않게 늘어놓은 것이므로, $\sigma'_i = \sigma_{\pi(i)}$인 전단사 $\pi$가 $\{1, \dots, r\}$ 위에 정해진다. $i > r$이면 $\sigma'_i$는 실매장이 아니므로 $\sigma'_i = \sigma_j$이거나 $\sigma'_i = \overline{\sigma_j}$인 $j > r$이 정확히 하나 있다. $\pi(i) = j$로 둔다. $i \ne i'$이고 $\pi(i) = \pi(i') = j$라 하자. $\sigma'_i$와 $\sigma'_{i'}$은 서로 다르고 둘 다 $\sigma_j$이거나 $\overline{\sigma_j}$이므로 $\sigma'_{i'} = \overline{\sigma'_i}$이다. 이것은 $\sigma'_1, \dots, \sigma'_{r+s}$가 유형에 맞춘 열이라는 것과 어긋난다. 따라서 $\pi$는 단사이고, 원소의 개수가 같은 유한집합 사이의 함수이므로 전단사이다. $|\overline{\sigma_j}(u)| = |\sigma_j(u)|$이므로(복소수의 절댓값의 (2)) 좌표에 관한 문장이 성립한다.

**(6)** (i) 유형이 $(1, 0)$이거나 $(0, 1)$이므로(매장의 유형과 판별식의 부호의 (5)) $\rho = 0$이고, (2)에 의해 $\mathsf{W}_K = \{0\}$이다.

(ii) 유형은 $(2, 0)$이다. $u \in K$는 실수인 복소수이고 $u = \iota(\operatorname{Re} u)$이므로([[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 (1)) 첫째 좌표는 $\ln|u| = \ln|\operatorname{Re} u|$이다. (2)에 의해 두 좌표의 합은 $0$이다.
:::

## 예시와 반례

:::example[ℚ(√2) 의 가역원]
$K = \iota(\mathbb{Q})(\sqrt{2})$에서 $u = 1 + \sqrt{2}$는 가역원이고, $\operatorname{Lg}_K(u) = (\ln(1 + \sqrt{2}),\ -\ln(1 + \sqrt{2}))$입니다. $1 + \sqrt{2}$의 로그는 약 $0.881$입니다. $u^2 = 3 + 2\sqrt{2}$의 상은 이 점의 두 배이고, $-u$의 상은 $u$의 상과 같습니다. 상은 모두 직선 $x_1 + x_2 = 0$ 위에 놓입니다.
:::

:::example[유형이 (1, 1)인 수체]
$K = \iota(\mathbb{Q})(\gamma)$, $\gamma = \iota(\sqrt[3]{2})$의 유형은 $(1, 1)$입니다. $u = \gamma - 1$은 $(\gamma - 1)(1 + \gamma + \gamma^2) = \gamma^3 - 1 = 1$이므로 가역원입니다. 실매장의 값은 약 $0.25992$이고 로그는 약 $-1.3474$입니다. 다른 매장의 값의 절댓값은 (2)에서 바로 나옵니다. 둘째 좌표가 $1.3474$이어야 하므로 절댓값의 로그는 그 반인 약 $0.6737$이고, 절댓값은 약 $1.9615$입니다.
:::

:::counterexample[가역원이 아닌 원소에 같은 식을 쓰면]
같은 식은 $K$의 $0$이 아닌 모든 원소에서 뜻이 있지만 (2)와 (4)는 성립하지 않습니다. $K = \iota(\mathbb{Q})(i)$에서 $\alpha = 1 + i$로 두면 하나뿐인 좌표가 $2\ln|1 + i| = \ln 2$이고 $0$이 아닙니다. 이것은 $\ln|\operatorname{Nm}_K(\alpha)|$입니다. 또 $K = \iota(\mathbb{Q})$에서 $1$과 $2$ 사이의 유리수는 무한히 많고, 이들의 좌표 $\ln q$는 모두 $0$과 $\ln 2$ 사이에 있습니다. 좌표가 유계인 원소가 무한히 많으므로 (4)의 (i)과 같은 일은 일어나지 않습니다.
:::

:::counterexample[2 를 곱하지 않으면 합이 0 이 아니다]
$K = \iota(\mathbb{Q})(\sqrt[3]{2})$의 $u = \gamma - 1$에서 두 좌표를 모두 $\ln|\sigma_i(u)|$로 두면 합은 약 $-1.3474 + 0.6737 = -0.6737$입니다. 이렇게 정해도 상은 직선 위에 놓이지만 그 직선은 $x_1 + 2x_2 = 0$입니다.
:::

## 확인 질문

:::check[로그 매장이 단사인 수체가 있을까요?]
없습니다. (3)에 의해 핵은 $\mu(K)$이고, 어느 수체에서나 $-1 \in \mu(K)$입니다. $u$와 $-u$의 상은 늘 같습니다.
:::

:::check[r + s = 1 이면 상은 무엇일까요?]
$\rho = 0$이므로 $\mathsf{W}_K = \{0\}$이고 상은 $0$ 하나입니다. (3)에 의해 가역원이 모두 $1$의 거듭제곱근이라는 뜻입니다. (6)의 (i)에 든 수체들이 이 경우입니다.
:::

:::check[ρ = 1 일 때 W_K 안의 상은 어떤 모양일까요?]
$\mathsf{W}_K$는 직선이고 상은 그 안의 이산 부분군입니다. 그래서 상은 $0$뿐이거나, 한 점의 정수배 전체입니다. 이 항목은 어느 쪽인지 말하지 않습니다. '유형이 (1, 1)인 수체'에서는 $0$이 아닌 점이 나왔으므로 뒤의 경우입니다.
:::
