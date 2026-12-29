---
title: 정수환과 p진 정수환
title_en: Rings of Integers and p-adic Integers as Dedekind Domains
aliases: [수체의 정수환은 데데킨트 정역이다, p진 정수환은 이산 값매김환이다, rings of integers are Dedekind domains]
kind: theorem
field: number-theory
msc: ["11R04", "13F05"]
level: undergrad
summary: 수체의 정수환은 체가 아닌 데데킨트 정역이고, 데데킨트 정역의 일반론이 주는 아이디얼의 분해는 앞에서 노름으로 증명한 분해와 같다. p진 정수환은 p 를 균등화원으로 갖는 이산 값매김환이고, 정수환보다 작은 ℤ[√−3] 은 데데킨트 정역이 아니다.
requires: [field, integral-domain, ideal, field-of-fractions, universal-property-of-field-of-fractions, maximal-and-prime-ideals, prime-number, number-field, ring-of-integers-of-a-number-field, norm-of-an-ideal, factorization-into-prime-ideals, p-adic-numbers, p-adic-integers, failure-in-z-sqrt-minus-3, maximal-condition-on-submodules, ideals-of-a-ring-of-fractions, primary-ideal, primary-decomposition-examples, integral-element-over-a-ring, integrally-closed-domain, krull-dimension, dimension-of-an-integral-extension, symbolic-power-of-a-prime-ideal, discrete-valuation-ring, dedekind-domain, ideal-factorization-in-a-dedekind-domain]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Factorization, Lemma 034X, algebra.tex:29703–29766; Lemma 09IG, algebra.tex:29771–29789; 절 Around Krull-Akizuki, Lemma 00PD, algebra.tex:29121–29176; 절 The Cohen structure theorem, Definition 0327, algebra.tex:44902–44906; Lemma 0328 의 증명의 첫 문장, algebra.tex:44916–44917"
    checked: original
    note: "Lemma 034X 와 00PD 는 데데킨트 정역과 이산 값매김환의 판정이다. 이 항목은 이 사이트의 정수환과 p진 정수환이 그 조건을 만족하는 것을, 앞에서 증명한 진술을 인용하여 확인한다. (1)은 차원이 1 인 뇌터 정역 A 와 그 분수체의 유한 확대 L 에서 A 의 L 안의 정수적 폐포가 데데킨트 정역이라는 Lemma 09IG 에서 A = ℤ 인 경우와 같은 결론이다. 출처는 크룰–아키즈키 정리로 극대 조건을 얻고, 이 항목은 아이디얼의 노름으로 얻는다. (3)은 p진 정수환이 p 를 균등화원으로 갖는 완비 이산 값매김환(출처의 말로는 Cohen ring)이라고 적은 문장과 겹친다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
데데킨트 정역은 [[dedekind-domain|데데킨트 정역]], 이산 값매김환과 균등화원, 값매김은 [[discrete-valuation-ring|이산 값매김환]]의 것이고, 아이디얼 $I$에서 $P$의 지수 $e_P(I)$는 [[ideal-factorization-in-a-dedekind-domain|데데킨트 정역의 아이디얼 분해]]의 것이다. 함수 $\iota : \mathbb{Z} \to \mathbb{C}$의 상 $\iota(\mathbb{Z})$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다.

1. (정수환) $K$가 [[number-field|수체]]이면 정수환 $\mathcal{O}_K$는 [[field|체]]가 아닌 데데킨트 정역이다.
2. (분해의 일치) $K$가 수체이고 $I$가 $\{0\}$이 아닌 $\mathcal{O}_K$의 [[ideal|아이디얼]], $P$가 $\{0\}$이 아닌 $\mathcal{O}_K$의 [[maximal-and-prime-ideals|소 아이디얼]]이면, $e_P(I)$는 [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 "$P$가 $I$의 분해에 나오는 횟수"와 같다.
3. ($p$진 정수환) $p$가 [[prime-number|소수]]이면 [[p-adic-integers|p진 정수환]] $\widehat{\mathbb{Z}}_p$는 $p$를 균등화원으로 갖는 이산 값매김환이다. $\mathbb{Q}_p$의 이산 값매김으로서 $\widehat{\mathbb{Z}}_p$의 값매김인 것은 $0$이 아닌 $x$를 $x$에서 $p$의 지수([[p-adic-numbers|p진수체]])로 보내는 함수이다.
4. (정수환보다 작은 환) $R = \iota(\mathbb{Z})[\sqrt{-3}]$과 그 극대 아이디얼 $P = \iota(2)R + (1 + \sqrt{-3})R$이 [[failure-in-z-sqrt-minus-3|정수환보다 작은 환에서 깨지는 예]]의 것이라 하자. $R$은 극대 조건을 갖고 $\{0\}$이 아닌 $R$의 소 아이디얼은 모두 극대 아이디얼이지만, $R$은 정수적으로 닫힌 정역이 아니므로 데데킨트 정역이 아니다. $R_P$는 이산 값매김환이 아니다.
:::

:::english
Dedekind domains, discrete valuation rings with their uniformizers and valuations, and the exponent $e_P(I)$ of $P$ in an ideal $I$ are those of the corresponding items. The image $\iota(\mathbb{Z})$ of the function $\iota : \mathbb{Z} \to \mathbb{C}$ is that of rings of integers of number fields.

1. (Rings of integers) If $K$ is a number field, its ring of integers $\mathcal{O}_K$ is a Dedekind domain that is not a field.
2. (The factorizations agree) If $K$ is a number field, $I$ an ideal of $\mathcal{O}_K$ other than $\{0\}$, and $P$ a prime ideal of $\mathcal{O}_K$ other than $\{0\}$, then $e_P(I)$ equals the number of times $P$ occurs in the factorization of $I$ in the sense of the item on unique factorization of ideals in rings of integers.
3. ($p$-adic integers) If $p$ is a prime number, the ring of $p$-adic integers $\widehat{\mathbb{Z}}_p$ is a discrete valuation ring with uniformizer $p$. The discrete valuation on $\mathbb{Q}_p$ that is the valuation of $\widehat{\mathbb{Z}}_p$ is the function sending a nonzero $x$ to the exponent of $p$ in $x$.
4. (A ring smaller than the ring of integers) Let $R = \iota(\mathbb{Z})[\sqrt{-3}]$ and its maximal ideal $P = \iota(2)R + (1 + \sqrt{-3})R$ be those of the example where factorization fails. $R$ satisfies the maximal condition and every prime ideal of $R$ other than $\{0\}$ is maximal, but $R$ is not an integrally closed domain and hence not a Dedekind domain. $R_P$ is not a discrete valuation ring.
:::

## 직관

수체의 정수환에서 아이디얼이 소 아이디얼의 곱으로 하나로 분해된다는 것은 수체 강의에서 이미 증명했습니다. 거기서는 노름이 유한하다는 것과 아이디얼의 류가 유한 개라는 것을 썼습니다. 여기서는 정수환이 데데킨트 정역의 세 조건을 만족한다는 것만 확인하면 같은 결론이 일반론에서 나옵니다. (2)는 두 이론이 같은 지수를 센다는 말입니다.

세 조건을 확인하는 데에는 노름이 쓰입니다. 지표가 유한하므로 아이디얼 하나 위에 있는 아이디얼은 유한 개이고, 유한 개 가운데에는 극대인 것이 있습니다.

(4)는 원소 몇 개가 빠진 것이 얼마나 큰 차이를 내는지 보여 줍니다. $\frac{1 + \sqrt{-3}}{2}$가 없는 환에서는 소 아이디얼 $P$ 하나의 둘레에서 지수로 재는 일이 무너집니다.

## 증명

:::idea
(1)은 정의의 세 조건을 앞의 진술에서 하나씩 가져온다. (2)는 두 분해가 모두 유일하다는 데서 나온다. (3)은 $p$진수를 가역원과 $p$의 거듭제곱의 곱으로 쓴 식이 바로 정의이다. (4)의 마지막은 거듭제곱이 아닌 준소 아이디얼을 쓴다.
:::

:::hint
(1) $I_0$이 $\{0\}$이 아닌 아이디얼이고 $N$이 그 노름이면, $I_0$을 포함하는 모든 아이디얼에 속하는 정수는 무엇인가요?
:::

:::hint
(4) $R_P$가 이산 값매김환이라면 $\iota(2)R_P$는 $PR_P$의 거듭제곱입니다. 이것을 $R$로 되돌리면 무엇이 되나요?
:::

:::proof
**1.** 수체의 정수환의 (1)과 (2)에 의해 $\mathcal{O}_K$는 [[integral-domain|정역]]이고 체가 아니다.

([[maximal-condition-on-submodules|극대 조건]]) $\mathcal{S}$가 $\mathcal{O}_K$의 아이디얼로 이루어진 공집합이 아닌 집합이라 하자. $\mathcal{S} = \{\{0\}\}$이면 $\{0\}$이 극대 원소이다. 그렇지 않으면 $\{0\}$이 아닌 $I_0 \in \mathcal{S}$가 있다. $N = [\mathcal{O}_K : I_0]$이라 하면 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (4)의 (i)에 의해 $\iota(N) \in I_0$이다. $I_0$을 포함하는 아이디얼은 모두 $\{0\}$이 아니고 $\iota(N)$을 원소로 가지므로 같은 항목의 (5)의 (i)에 의해 유한 개이다. $I_0 \subseteq J$인 $J \in \mathcal{S}$ 가운데 노름이 가장 작은 것을 잡자. $J \subseteq L$이고 $L \in \mathcal{S}$이면 같은 항목의 (3)의 (i)에 의해 $L$의 노름은 $J$의 노름의 약수이고, 고른 방법에 의해 두 노름이 같으므로 $L = J$이다. 곧 $J$는 $\mathcal{S}$의 극대 원소이다.

(정수적으로 닫힘) [[integrally-closed-domain|정수적으로 닫힌 정역]]의 (7)이다.

(소 아이디얼) $\{0\}$이 아닌 소 아이디얼은 정수환의 아이디얼과 노름의 (6)의 (i)에 의해 극대 아이디얼이다.

**2.** 데데킨트 정역의 아이디얼 분해의 (1)에 의해 $I = P_1^{e_1} \cdots P_r^{e_r}$이고, 여기서 $P_1, \dots, P_r$은 $I$를 포함하는 $\{0\}$이 아닌 소 아이디얼 전체이며 $e_i = e_{P_i}(I) \ge 1$이다. 수체의 정수환에서 아이디얼의 유일 인수분해의 (3)의 (iv)에 의해 $e_i$는 $P_i$가 $I$의 분해에 나오는 횟수이다. $I \not\subseteq P$이면 $e_P(I) = 0$이고, 같은 (3)의 (iii)에 의해 나오는 횟수도 $0$이다.

**3.** p진 정수환의 (1)의 (i)에 의해 $\widehat{\mathbb{Z}}_p$는 정역이다. $p \ne 0$이고, 같은 항목의 (2)의 (iv)에 의해 $p$는 가역원이 아니다. $0$이 아닌 $x \in \widehat{\mathbb{Z}}_p$는 같은 항목의 (2)의 (ii)에 의해 $x = p^ku$이고 $u$는 가역원, $k \ge 0$이다. 이것이 $p$를 균등화원으로 갖는 이산 값매김환의 정의이다. 같은 항목의 (1)의 (iii)에 의해 $\mathbb{Q}_p$는 $\widehat{\mathbb{Z}}_p$의 [[field-of-fractions|분수체]]와 [[universal-property-of-field-of-fractions|같은 것으로 볼 수 있고]], $x = p^ku$이고 $u \in \widehat{\mathbb{Z}}_p^{\times}$이면 이산 값매김환의 (2)에 의해 $x$의 값매김은 $k$, 곧 $x$에서 $p$의 지수이다.

**4.** [[primary-decomposition-examples|준소 분해의 예]]의 머리에서 말한 대로 $R$은 극대 조건을 갖는다. $\sqrt{-3}$은 $T^2 + 3$의 근이므로 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)에 의해 $R$은 $\iota(\mathbb{Z})$의 유한 확대이다. $\iota(\mathbb{Z}) \cong \mathbb{Z}$는 극대 조건을 갖고 크룰 차원이 $1$이므로([[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]의 (2)의 (iii)) [[dimension-of-an-integral-extension|정수적 확대의 크룰 차원]]의 (3)에 의해 $\operatorname{kdim} R = 1$이다. $Q$가 $\{0\}$이 아닌 $R$의 소 아이디얼이고 $Q \subseteq M$인 극대 아이디얼 $M$이 $Q$와 다르면 $\{0\}, Q, M$이 길이 $2$인 사슬이 되어 모순이다. 따라서 $Q$는 극대이다. 정수적으로 닫힌 정역의 (8)의 (i)에 의해 $R$은 정수적으로 닫혀 있지 않다.

$R_P$가 이산 값매김환이라고 하자. [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (1)의 (i)에 의해 $\iota(2)R_P$는 $\{0\}$이 아닌 아이디얼이므로 이산 값매김환의 (4)에 의해 $\iota(2)R_P = (PR_P)^n = P^nR_P$인 $n \ge 0$이 있다. $\iota(2) \in P$이므로 $n \ge 1$이다. $\lambda : R \to R_P$가 $\lambda(x) = \frac{x}{1}$이라 하자. 준소 분해의 예의 (4)에 의해 $\iota(2)R$은 $P$-[[primary-ideal|준소 아이디얼]]이므로, $sx \in \iota(2)R$이고 $s \notin P$이면 $x \in \iota(2)R$이고, 따라서 $\lambda^{-1}(\iota(2)R_P) = \iota(2)R$이다. 한편 $P$가 극대이므로 [[symbolic-power-of-a-prime-ideal|소 아이디얼의 기호적 거듭제곱]]의 (1)과 (3)에 의해 $\lambda^{-1}(P^nR_P) = P^n$이다. 그러면 $\iota(2)R = P^n$이 되어 준소 분해의 예의 (4)에 어긋난다.
:::

## 예시와 반례

:::example[유리수체의 정수환]
$K = \iota(\mathbb{Q})$이면 $\mathcal{O}_K = \iota(\mathbb{Z})$이고 (1)은 $\mathbb{Z}$가 데데킨트 정역이라는 말입니다. $P = \iota(3)\mathcal{O}_K$, $I = \iota(18)\mathcal{O}_K$이면 $e_P(I) = 2$이고, 이것은 $18$의 소인수분해에서 $3$의 지수입니다.
:::

:::example[가우스 정수에서 2, 3, 5]
$K = \iota(\mathbb{Q})(i)$의 정수환에서 $2 = -i(1 + i)^2$이므로 $1 + i$가 생성하는 소 아이디얼의 지수는 $2$입니다. $5 = (2 + i)(2 - i)$는 서로 다른 두 소 아이디얼의 곱으로 갈라지고, $3$이 생성하는 아이디얼은 그대로 소 아이디얼입니다. 이 정수환은 주 아이디얼 정역이기도 합니다.
:::

:::example[ℤ 의 소 아이디얼 pℤ 에서의 분수환과 p진 정수환]
$p\mathbb{Z}$에서의 분수환과 $\widehat{\mathbb{Z}}_p$는 둘 다 $p$를 균등화원으로 갖는 이산 값매김환이고, 앞의 것은 뒤의 것에 들어 있습니다. 두 값매김은 유리수에서 같습니다. $\frac{18}{5}$의 값매김은 $p = 3$일 때 두 환에서 모두 $2$입니다. 뒤의 환에는 유리수가 아닌 원소가 많습니다.
:::

:::counterexample[(4)의 환을 조금 키우면]
$R$에 $\frac{1 + \sqrt{-3}}{2}$를 더한 환은 $\iota(\mathbb{Q})(\sqrt{-3})$의 정수환이고 데데킨트 정역입니다. 그 환에서 $2$가 생성하는 아이디얼은 (4)의 $P$와 같은 집합이고 소 아이디얼입니다. $R$에서는 $2$가 생성하는 아이디얼이 이 $P$보다 작습니다.
:::

## 확인 질문

:::check[(1)의 극대 조건의 증명에서 가장 작은 노름을 고른 까닭은 무엇인가?]
아이디얼이 커지면 노름은 작아지기 때문입니다. $J \subseteq L$이면 $L$의 노름이 $J$의 노름을 나눕니다. 그래서 노름이 가장 작은 것이 극대 원소입니다. 노름은 자연수이므로 가장 작은 값이 있습니다.
:::

:::check[(4)의 R 에서 P 가 아닌 소 아이디얼에서의 분수환은 어떤가?]
$Q$가 $\{0\}$도 $P$도 아닌 소 아이디얼이면 $R_Q$는 이산 값매김환입니다. $P$는 $2\mathcal{O}_{-3}$과 같은 집합이므로 $Q$ 밖에 있는 $P$의 원소 $s$를 고르면 $s\mathcal{O}_{-3} \subseteq P \subseteq R$입니다. 그래서 $\mathcal{O}_{-3}$의 원소는 모두 분모를 $s$로 하여 $R_Q$에 속하고, $R_Q$는 정수환의 분수환과 같아집니다. 문제는 $P$ 한 곳에만 있습니다.
:::
