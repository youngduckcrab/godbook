---
title: 이산 값매김환의 특징짓기
title_en: Characterizations of Discrete Valuation Rings
aliases: [이산 값매김환의 판정, equivalent conditions for a DVR]
kind: theorem
field: ring-theory
msc: ["13F30", "13H05"]
level: undergrad
summary: 극대 조건을 갖는 체가 아닌 국소 정역이 이산 값매김환인 것은 극대 아이디얼이 원소 하나로 생성되는 것과 같고, 정수적으로 닫혀 있으면서 소 아이디얼이 둘뿐인 것과도 같다. 극대 아이디얼을 그 제곱으로 나눈 벡터공간이 1차원이라는 것으로도 판정한다.
requires: [field, module-homomorphism, integral-domain, ideal, field-of-fractions, maximal-and-prime-ideals, product-of-finitely-many-ideals, radical-of-an-ideal, principal-ideal-domain, dimension-over-a-field, monic-relation-of-an-endomorphism, maximal-condition-on-submodules, local-ring, minimal-generators-over-a-local-ring, minimal-prime-ideals, integral-element-over-a-ring, integrally-closed-domain, krull-dimension, discrete-valuation-ring]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Around Krull-Akizuki, Lemma 00PD, algebra.tex:29121–29176; Definition 09DZ, algebra.tex:29178–29182; 절 Dimension, Definition 00KU, algebra.tex:14621–14633"
    checked: original
    note: "(가), (나), (라)가 출처의 (1), (4), (5)에 해당한다. 출처의 (5)는 정규이고 차원이 1 이라는 말로 적혀 있다. 출처의 (2)(값매김환)와 (3)(정칙 국소환)은 이 강의가 그 말을 정하지 않으므로 싣지 않았고, (3)이 뜻하는 것은 (바)로 적었다(정칙 국소환은 Definition 00KU 의 것이다). 끝 문장에서 𝔪 = πD 인 π 가 균등화원이라는 것이 출처의 균등화원의 정의이다. 확인 질문 '이산 값매김환에서 𝔪/𝔪² 의 원소는 어떻게 생겼는가?'의 답은 출처가 (3)에서 (1)로 가는 증명에서 𝔪ⁿ/𝔪ⁿ⁺¹ 이 πⁿ 으로 생성되는 1차원 공간이라고 적은 것과 같다. 출처는 (5)에서 (4)로 갈 때 𝔪 이 원소 하나로 생성되지 않으면 동형사상이 아닌 유한 준동형 A → A′ 이 있다는 보조정리를 쓴다."
  - ref: mathlib4-commutative-algebra
    loc: "exists_maximalIdeal_pow_eq_of_principal, Mathlib/RingTheory/DiscreteValuationRing/TFAE.lean:38–89; maximalIdeal_isPrincipal_of_isDedekindDomain, Mathlib/RingTheory/DiscreteValuationRing/TFAE.lean:91–149; tfae_of_isNoetherianRing_of_isLocalRing_of_isDomain, Mathlib/RingTheory/DiscreteValuationRing/TFAE.lean:165–192; IsDiscreteValuationRing.TFAE, Mathlib/RingTheory/DiscreteValuationRing/TFAE.lean:208–223"
    checked: original
    note: "(가), (나), (라), (마), (바)는 넷째 정리의 조건이고, (다)는 체인 경우도 허락하는 셋째 정리의 첫 조건이다. 두 정리에 있는 값매김환이라는 조건과 데데킨트 정역이라는 조건은 싣지 않았다. (나)에서 (마)를 얻는 것이 첫째 정리이다. (라)에서 (나)로 가는 증명은 출처의 둘째 정리처럼 𝔪 의 거듭제곱이 aD 에 들어가는 가장 작은 지수를 잡는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(D, \mathfrak{m})$이 [[local-ring|국소환]]이고 $D$가 [[maximal-condition-on-submodules|극대 조건]]을 갖는 [[integral-domain|정역]]이며 [[field|체]]가 아니라 하자. 그러면 $\mathfrak{m} \ne \{0\}$이다. 이산 값매김환은 [[discrete-valuation-ring|이산 값매김환]]의 것이다. 다음은 서로 같다.

- (가) $D$는 이산 값매김환이다.
- (나) $\mathfrak{m}$은 주 [[ideal|아이디얼]]이다.
- (다) $D$는 [[principal-ideal-domain|주 아이디얼 정역]]이다.
- (라) $D$는 [[integrally-closed-domain|정수적으로 닫힌 정역]]이고, $D$의 [[maximal-and-prime-ideals|소 아이디얼]]은 $\{0\}$과 $\mathfrak{m}$뿐이다.
- (마) $\{0\}$이 아닌 $D$의 아이디얼은 모두 $n \ge 0$인 어떤 정수에 대한 $\mathfrak{m}^n$이다([[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]).
- (바) $\dim_{D/\mathfrak{m}} \mathfrak{m}/\mathfrak{m}^2 = 1$이다.

(라)의 소 아이디얼에 관한 조건은 $\operatorname{kdim} D = 1$이라는 것과 같다([[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]). 또 이 조건들이 성립할 때 $D$의 균등화원은 정확히 $\mathfrak{m} = \pi D$인 $\pi$이고, 정확히 $\pi \in \mathfrak{m}$, $\pi \notin \mathfrak{m}^2$인 $\pi$이다.
:::

:::english
Let $(D, \mathfrak{m})$ be a local ring such that $D$ is an integral domain satisfying the maximal condition and is not a field. Then $\mathfrak{m} \ne \{0\}$. Discrete valuation rings are as defined before. The following are equivalent.

- (a) $D$ is a discrete valuation ring.
- (b) $\mathfrak{m}$ is a principal ideal.
- (c) $D$ is a principal ideal domain.
- (d) $D$ is an integrally closed domain, and the only prime ideals of $D$ are $\{0\}$ and $\mathfrak{m}$.
- (e) Every ideal of $D$ other than $\{0\}$ is $\mathfrak{m}^n$ for some integer $n \ge 0$.
- (f) $\dim_{D/\mathfrak{m}} \mathfrak{m}/\mathfrak{m}^2 = 1$.

The condition on prime ideals in (d) is the same as $\operatorname{kdim} D = 1$. Moreover, when these conditions hold, the uniformizers of $D$ are exactly the $\pi$ with $\mathfrak{m} = \pi D$, and exactly the $\pi$ with $\pi \in \mathfrak{m}$ and $\pi \notin \mathfrak{m}^2$.
:::

## 직관

여섯 조건은 같은 환을 다른 쪽에서 본 것입니다. (나)는 원소 하나로 재는 말, (마)는 아이디얼의 줄, (바)는 선형대수, (라)는 분수체 안에서 본 말입니다.

실제로 확인하기 쉬운 것은 (바)와 (라)입니다. 평면곡선의 점에서는 $\mathfrak{m}/\mathfrak{m}^2$의 차원이 편도함수로 계산됩니다. 정수환에서는 정수적으로 닫혀 있다는 것을 이미 압니다. 쓰기 좋은 것은 (가)와 (마)입니다. 그래서 이 정리는 확인하기 쉬운 쪽에서 쓰기 좋은 쪽으로 건너는 다리입니다.

(라)에서 (나)로 가는 걸음이 가장 어렵습니다. $\mathfrak{m} = \pi D$이면 $\frac{1}{\pi}$은 $\mathfrak{m}$을 $D$ 안으로 옮기는 분수입니다. 증명은 $\pi$를 모르는 채로 그런 분수 $\frac{b}{a}$를 먼저 찾습니다. 이 분수가 $\mathfrak{m}$을 $\mathfrak{m}$ 안으로 옮긴다면 정수적이 되어 $D$에 속해야 하므로, $\mathfrak{m}$을 $D$ 전체로 옮길 수밖에 없습니다.

## 증명

:::idea
(가)→(다)→(라)→(나)→(가)로 한 바퀴 돌고, (가)→(마)→(나)와 (나)↔(바)를 더한다. (라)→(나)에서는 정수적으로 닫혔다는 조건을 자기준동형의 모닉 관계식으로 쓴다.
:::

:::hint
(라)→(나): $0$이 아닌 $a \in \mathfrak{m}$에 대하여 $\mathfrak{m}^n \subseteq aD$인 가장 작은 $n$을 잡고, $\mathfrak{m}^{n-1}$에서 $aD$ 밖의 원소 $b$를 고르세요. $b\mathfrak{m}$은 어디에 속하나요?
:::

:::hint
(나)→(가): $a$를 $\pi$로 끝없이 나눌 수 있다면 몫들이 생성하는 아이디얼은 어떤 줄을 이루나요?
:::

:::proof
$D$가 체가 아니므로 $0$이 아닌 가역원이 아닌 원소가 있고, 그것은 $\mathfrak{m}$에 속한다. 따라서 $\mathfrak{m} \ne \{0\}$이다.

**(가)이면 (다).** 이산 값매김환의 (4)의 (ii)이다.

**(다)이면 (라).** 정수적으로 닫힌 정역의 (3)에 의해 $D$는 정수적으로 닫혀 있다. $\{0\}$이 아닌 소 아이디얼은 크룰 차원의 (2)의 (iii)에 의해 극대 아이디얼이고, 국소환의 극대 아이디얼은 $\mathfrak{m}$뿐이다. $\{0\}$과 $\mathfrak{m}$은 소 아이디얼이다.

**(라)이면 (나).** $0$이 아닌 $a \in \mathfrak{m}$을 하나 잡자. $aD$는 진아이디얼이고, $aD$를 포함하는 소 아이디얼은 $\{0\}$이 아니므로 $\mathfrak{m}$뿐이다. [[minimal-prime-ideals|극소 소 아이디얼]]의 (3)에 의해 $\operatorname{rad} aD = \mathfrak{m}$이고([[radical-of-an-ideal|아이디얼의 근기]]) $\mathfrak{m}^n \subseteq aD$인 자연수 $n$이 있다. 그런 $n$ 가운데 가장 작은 것을 잡으면 $\mathfrak{m}^{n-1} \not\subseteq aD$이다($n = 1$이면 $\mathfrak{m}^0 = D$이고 $aD$가 진아이디얼이다). $b \in \mathfrak{m}^{n-1}$이고 $b \notin aD$인 $b$를 잡자. $b \ne 0$이고, 모든 $c \in \mathfrak{m}$에서 $bc \in \mathfrak{m}^n \subseteq aD$이다. $D$가 정역이므로
$$
bc = a\,\psi(c)
$$
인 $\psi(c) \in D$가 하나씩 있고, $\psi : \mathfrak{m} \to D$는 $D$-[[module-homomorphism|준동형]]이다. 따라서 $\psi(\mathfrak{m})$은 $D$의 아이디얼이다.

$\psi(\mathfrak{m}) \subseteq \mathfrak{m}$이라고 하자. 극대 조건을 갖는 가군과 환의 (1)에 의해 $\mathfrak{m}$은 유한생성 $D$-가군이므로, 자기준동형의 모닉 관계식의 (2)에 의해([[monic-relation-of-an-endomorphism|그 항목]]의 $I$를 $D$로 둔다) 정수 $N \ge 1$과 $a_0, \dots, a_{N-1} \in D$가 있어 모든 $c \in \mathfrak{m}$에서 $\psi^N(c) + \sum_{e=0}^{N-1} a_e\psi^e(c) = 0$이다. $D$를 [[field-of-fractions|분수체]] $\operatorname{Frac} D$의 부분환으로 보면 $\psi^e(c) = \bigl(\frac{b}{a}\bigr)^ec$이다. $0$이 아닌 $c \in \mathfrak{m}$을 넣고 $c$로 나누면
$$
\Bigl(\frac{b}{a}\Bigr)^N + \sum_{e=0}^{N-1} a_e\Bigl(\frac{b}{a}\Bigr)^e = 0
$$
이므로 $\frac{b}{a}$는 $D$ 위에서 [[integral-element-over-a-ring|정수적]]이다. $D$가 정수적으로 닫혀 있으므로 $\frac{b}{a} \in D$이고 $b \in aD$가 되어 모순이다.

따라서 $\psi(\mathfrak{m}) \not\subseteq \mathfrak{m}$이다. 국소환의 진아이디얼은 $\mathfrak{m}$에 포함되므로 $\psi(\mathfrak{m}) = D$이고, $\psi(\pi) = 1$인 $\pi \in \mathfrak{m}$이 있다. $b\pi = a$이다. $c \in \mathfrak{m}$이면 $bc = a\psi(c) = b\pi\psi(c)$이고 $b \ne 0$이므로 $c = \pi\psi(c)$이다. 곧 $\mathfrak{m} = \pi D$이다.

**(나)이면 (가).** $\mathfrak{m} = \pi D$라 하자. $\mathfrak{m} \ne \{0\}$이고 $\mathfrak{m} \ne D$이므로 $\pi$는 $0$도 가역원도 아니다. $0$이 아닌 $a \in D$가 어떤 가역원 $u$와 $n \ge 0$으로도 $u\pi^n$이 아니라고 하자. $n$에 관한 귀납법으로, $n \ge 0$마다 $a = \pi^ny_n$인 $y_n \in D$가 있고 이런 $y_n$은 하나뿐임을 보인다. $y_0 = a$이다. $a = \pi^ny_n$이면 $y_n$은 가정에 의해 가역원이 아니므로 $y_n \in \mathfrak{m} = \pi D$이고, $y_n = \pi y_{n+1}$인 $y_{n+1}$이 있다. 정역이므로 $y_n$은 하나로 정해진다. $y_nD \subseteq y_{n+1}D$이므로 극대 조건을 갖는 가군과 환의 (2)에 의해 $y_nD = y_{n+1}D$인 $n$이 있다. $y_{n+1} = y_nt = \pi y_{n+1}t$인 $t \in D$가 있고, $a \ne 0$에서 $y_{n+1} \ne 0$이므로 $\pi t = 1$이다. 이것은 $\pi$가 가역원이 아니라는 데 어긋난다. 따라서 $D$는 $\pi$를 균등화원으로 갖는 이산 값매김환이다.

**(가)이면 (마).** $\pi$가 균등화원이면 이산 값매김환의 (4)의 (iii)에 의해 $\mathfrak{m} = \pi D$이고, (4)의 (i)이 결론이다.

**(마)이면 (나).** $\mathfrak{m}$은 유한생성이고 $\{0\}$이 아니므로 국소환과 소 아이디얼에서의 분수환의 (5)에 의해 $\mathfrak{m} \ne \mathfrak{m}^2$이다. $\pi \in \mathfrak{m}$, $\pi \notin \mathfrak{m}^2$인 $\pi$를 잡으면 $\pi \ne 0$이므로 $\pi D = \mathfrak{m}^n$인 $n \ge 0$이 있다. $\pi D \subseteq \mathfrak{m}$이므로 $n \ge 1$이고, $n \ge 2$이면 $\pi \in \mathfrak{m}^2$이 되므로 $n = 1$이다.

**(나)와 (바).** [[minimal-generators-over-a-local-ring|국소환 위의 최소 생성계]]의 (5)에 의해 (나)는 $\dim_{D/\mathfrak{m}} \mathfrak{m}/\mathfrak{m}^2 \le 1$인 것과 같다([[dimension-over-a-field|차원]]). 앞에서 본 것처럼 $\mathfrak{m} \ne \mathfrak{m}^2$이므로 이 차원은 $0$이 아니다.

**끝 문장.** $D$가 정역이므로 소 아이디얼이 $\{0\}$과 $\mathfrak{m}$뿐이면 가장 긴 사슬은 $\{0\}, \mathfrak{m}$이고 $\operatorname{kdim} D = 1$이다. 거꾸로 $\operatorname{kdim} D = 1$이고 $P$가 $\{0\}$도 $\mathfrak{m}$도 아닌 소 아이디얼이면 $\{0\}, P, \mathfrak{m}$이 길이 $2$인 사슬이 되어 모순이다.

$D$가 이산 값매김환이라 하자. 균등화원 $\pi$에서 $\mathfrak{m} = \pi D$이고, 거꾸로 $\mathfrak{m} = \pi D$이면 (나)에서 (가)로 가는 증명에 의해 $\pi$는 균등화원이다. $v$가 값매김이면 이산 값매김환의 (4)의 (i)에 의해 $\pi \in \mathfrak{m}$, $\pi \notin \mathfrak{m}^2$인 것은 $v(\pi) = 1$인 것이고, 같은 항목의 (2)에 의해 이것은 균등화원인 것이다.
:::

## 예시와 반례

:::example[ℤ 의 소수에서의 분수환]
$P = 5\mathbb{Z}$이면 $\mathbb{Z}_P$의 극대 아이디얼은 $\frac{5}{1}$로 생성되므로 (나)에 의해 이산 값매김환입니다. $\frac{10}{1} = \frac{5}{1} \cdot \frac{2}{1}$이고 $\frac{2}{1}$가 가역원이므로 $\frac{10}{1}$도 균등화원입니다. $\frac{25}{1}$는 $\mathfrak{m}^2$의 원소여서 균등화원이 아닙니다.
:::

:::counterexample[정수적으로 닫혀 있지 않은 국소 정역]
$k$가 체이고 $C = \{f \in k[X] : f\text{의 1차 계수가 }0\}$이라 합시다. $C$는 $X^2$과 $X^3$으로 생성되는 대수이고 $k[X]$의 부분환입니다. $P$를 상수항이 $0$인 $C$의 원소 전체라 하면 $P$는 극대 아이디얼이고, $P$의 원소는 $X^2$ 이상의 항만 가집니다. $P^2$은 $X^4$ 이상의 항만 갖는 다항식 전체이므로 $P/P^2$은 $X^2$, $X^3$의 잉여류를 기저로 하는 $2$차원 공간입니다. $C_P$는 극대 조건을 갖는 국소 정역이고 소 아이디얼이 둘뿐이지만 (바)가 성립하지 않습니다. $X = \frac{X^3}{X^2}$이 $C_P$ 위에서 정수적이면서 $C_P$에 속하지 않습니다.
:::

:::counterexample[소 아이디얼이 더 있는 국소 정역]
$k[X, Y]$를 $(X, Y)$에서 분수환으로 만든 환은 정수적으로 닫힌 국소 정역이지만 $\{0\}$과 극대 아이디얼 사이에 $(X)$에서 오는 소 아이디얼이 있습니다. $\mathfrak{m}/\mathfrak{m}^2$은 $2$차원입니다. (라)의 두 조건은 어느 하나만으로는 모자랍니다.
:::

:::counterexample[체를 뺀 까닭]
$D$가 체이면 $\mathfrak{m} = \{0\}$은 주 아이디얼이고 $D$는 주 아이디얼 정역이므로 (나)와 (다)는 성립합니다. 그러나 $\mathfrak{m}/\mathfrak{m}^2$은 $0$차원이고 $D$는 이산 값매김환이 아닙니다.
:::

## 확인 질문

:::check[(나)에서 (가)로 가는 증명에서 극대 조건은 어디에 쓰이는가?]
$a$를 $\pi$로 끝없이 나누는 일이 없다는 데 쓰입니다. 몫 $y_n$이 생성하는 아이디얼이 커지는 줄을 이루고, 극대 조건이 그 줄을 멈춥니다. 멈춘 곳에서 $\pi$가 가역원이라는 모순이 나옵니다.
:::

:::check[이산 값매김환에서 𝔪/𝔪² 의 원소는 어떻게 생겼는가?]
$\mathfrak{m} = \pi D$이므로 모든 원소가 $c\pi$의 잉여류이고, 이것은 $c$를 $\mathfrak{m}$으로 나눈 나머지로 정해집니다. 그래서 $\pi$의 잉여류 하나가 $D/\mathfrak{m}$ 위의 기저입니다. $\mathfrak{m}^n/\mathfrak{m}^{n+1}$도 마찬가지로 $\pi^n$의 잉여류를 기저로 하는 $1$차원 공간입니다.
:::
