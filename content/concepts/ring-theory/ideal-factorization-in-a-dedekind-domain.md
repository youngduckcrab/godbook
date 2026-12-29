---
title: 데데킨트 정역의 아이디얼 분해
title_en: Factorization of Ideals in a Dedekind Domain
aliases: [데데킨트 정역에서 아이디얼의 유일 인수분해, unique factorization of ideals in Dedekind domains]
kind: theorem
field: ring-theory
msc: ["13F05", "11R04"]
level: undergrad
summary: 데데킨트 정역에서 0 이 아닌 아이디얼은 소 아이디얼의 거듭제곱의 곱으로 하나로 분해되고, 지수는 그 소 아이디얼에서의 분수환에서 읽힌다. 그래서 아이디얼의 포함은 나누어떨어짐과 같고, 곱은 소거할 수 있으며, 모든 아이디얼은 원소 둘로 생성된다.
requires: [field, ideal, maximal-and-prime-ideals, product-of-ideals, product-of-finitely-many-ideals, comaximal-ideals, chinese-remainder-theorem-for-rings, divisibility-in-integral-domains, uniqueness-when-irreducibles-are-prime, unique-factorization-domain, principal-ideal-domain, factorization-in-principal-ideal-domains, maximal-condition-on-submodules, ideals-of-a-ring-of-fractions, local-global-principle-for-modules, minimal-prime-ideals, primary-ideal, existence-of-primary-decomposition, height-of-a-prime-ideal, symbolic-power-of-a-prime-ideal, discrete-valuation-ring, dedekind-domain]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Factorization, Lemma 034V, algebra.tex:29645–29653; Definition 034W, algebra.tex:29655–29663; Lemma 034X 의 증명, algebra.tex:29752–29765"
    checked: original
    note: "(1)이 출처의 정의가 요구하는 분해이다. 출처의 증명은 극대 아이디얼 하나를 나누어 가며 뇌터 귀납법으로 분해를 만들고, 유일성은 'We omit the proof of uniqueness of the factorization' 이라 적는다. 이 항목은 소 아이디얼마다 분수환에서 지수를 정하고, 두 아이디얼이 같은지를 극대 아이디얼마다 확인하여 존재와 유일성을 함께 얻는다. (5)에서 주 아이디얼 정역이 유일 인수분해 정역이라는 쪽은 Lemma 034V 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$D$가 [[dedekind-domain|데데킨트 정역]]이라 하자. 아이디얼의 곱과 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이고, 빈 곱은 $D$이다. $I$, $J$, $J'$은 $\{0\}$이 아닌 $D$의 [[ideal|아이디얼]]이고, $P$는 $\{0\}$이 아닌 $D$의 [[maximal-and-prime-ideals|소 아이디얼]]이다.

**지수.** 데데킨트 정역의 (1)에 의해 $D_P$는 [[discrete-valuation-ring|이산 값매김환]]이고, $ID_P$([[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]])는 $\{0\}$이 아닌 $D_P$의 아이디얼이다. 이산 값매김환의 (4)의 (i)에 의해
$$
ID_P = (PD_P)^e
$$
인 정수 $e \ge 0$이 정확히 하나 있다. 이것을 $e_P(I)$로 쓰고 **$I$에서 $P$의 지수**(exponent of $P$ in $I$)라 한다.

다음이 성립한다.

1. (유일 분해) $e_P(I) \ge 1$인 것은 정확히 $I \subseteq P$일 때이고, 그런 $P$는 유한 개이다. 그것을 $P_1, \dots, P_r$($r \ge 0$)이라 하면
   $$
   I = P_1^{e_{P_1}(I)} \cdots P_r^{e_{P_r}(I)}
   $$
   이다. 거꾸로 $Q_1, \dots, Q_s$($s \ge 0$)가 $\{0\}$이 아닌 서로 다른 소 아이디얼이고 $a_1, \dots, a_s$가 자연수이며 $I = Q_1^{a_1} \cdots Q_s^{a_s}$이면, $Q_1, \dots, Q_s$는 $I$를 포함하는 $\{0\}$이 아닌 소 아이디얼 전체이고 모든 $j$에서 $a_j = e_{Q_j}(I)$이다.
2. (지수로 읽기)
   - (i) 모든 $P$에서 $e_P(IJ) = e_P(I) + e_P(J)$이다. 모든 $P$에서 $e_P(I) = e_P(J)$이면 $I = J$이다.
   - (ii) 다음은 서로 같다: $I \subseteq J$이다, 모든 $P$에서 $e_P(I) \ge e_P(J)$이다, $I = JL$인 $D$의 아이디얼 $L$이 있다.
3. (소거) $IJ = IJ'$이면 $J = J'$이다. $0$이 아닌 $a \in I$마다 $IL = aD$인 아이디얼 $L$이 있다.
4. (준소 분해) $I \ne D$이고 (1)의 $P_1, \dots, P_r$과 $e_i = e_{P_i}(I)$에 대하여 $I = P_1^{e_1} \cap \cdots \cap P_r^{e_r}$이고, 이것은 $I$의 군더더기 없는 [[existence-of-primary-decomposition|준소 분해]]이다.
5. (유일 인수분해 정역일 때) $D$가 [[unique-factorization-domain|유일 인수분해 정역]]인 것은 정확히 $D$가 [[principal-ideal-domain|주 아이디얼 정역]]일 때이다.
6. (원소 둘) $0$이 아닌 모든 $a \in I$에 대하여 $I = aD + bD$인 $b \in I$가 있다.
:::

:::english
Let $D$ be a Dedekind domain. Products and powers of ideals are those of finite products and powers of ideals, and the empty product is $D$. Here $I$, $J$, $J'$ are ideals of $D$ other than $\{0\}$, and $P$ is a prime ideal of $D$ other than $\{0\}$.

**Exponents.** By (1) of Dedekind domains $D_P$ is a discrete valuation ring, and $ID_P$ is an ideal of $D_P$ other than $\{0\}$. By (4)(i) of discrete valuation rings there is exactly one integer $e \ge 0$ with
$$
ID_P = (PD_P)^e.
$$
We write it $e_P(I)$ and call it the **exponent of $P$ in $I$**.

The following hold.

1. (Unique factorization) $e_P(I) \ge 1$ exactly when $I \subseteq P$, and there are only finitely many such $P$. If they are $P_1, \dots, P_r$ ($r \ge 0$), then
   $$
   I = P_1^{e_{P_1}(I)} \cdots P_r^{e_{P_r}(I)}.
   $$
   Conversely, if $Q_1, \dots, Q_s$ ($s \ge 0$) are distinct prime ideals other than $\{0\}$, $a_1, \dots, a_s$ are positive integers, and $I = Q_1^{a_1} \cdots Q_s^{a_s}$, then $Q_1, \dots, Q_s$ are all the prime ideals other than $\{0\}$ containing $I$, and $a_j = e_{Q_j}(I)$ for every $j$.
2. (Reading exponents)
   - (i) $e_P(IJ) = e_P(I) + e_P(J)$ for every $P$. If $e_P(I) = e_P(J)$ for every $P$, then $I = J$.
   - (ii) The following are equivalent: $I \subseteq J$; $e_P(I) \ge e_P(J)$ for every $P$; $I = JL$ for some ideal $L$ of $D$.
3. (Cancellation) If $IJ = IJ'$ then $J = J'$. For every nonzero $a \in I$ there is an ideal $L$ with $IL = aD$.
4. (Primary decomposition) If $I \ne D$, then with $P_1, \dots, P_r$ as in (1) and $e_i = e_{P_i}(I)$ we have $I = P_1^{e_1} \cap \cdots \cap P_r^{e_r}$, and this is an irredundant primary decomposition of $I$.
5. (When it is a unique factorization domain) $D$ is a unique factorization domain exactly when $D$ is a principal ideal domain.
6. (Two elements) For every nonzero $a \in I$ there is $b \in I$ with $I = aD + bD$.
:::

## 직관

정수에서 $12\mathbb{Z} = (2\mathbb{Z})^2(3\mathbb{Z})$이라고 쓰는 것과 같은 일이 모든 데데킨트 정역에서 됩니다. 원소의 분해가 여럿일 수 있는 환에서도 아이디얼의 분해는 하나입니다.

지수를 정하는 방법에 주의하세요. $I$를 먼저 분해한 다음 지수를 세는 것이 아니라, 소 아이디얼 $P$ 하나의 둘레로 들어가 그곳의 줄에서 $I$가 몇째 자리에 있는지 읽습니다. 자리마다 읽은 수를 모아 곱을 만들면 원래의 아이디얼과 모든 자리에서 같고, 모든 극대 아이디얼에서 같은 두 아이디얼은 같습니다.

(2)의 (ii)는 "품으면 나눈다"는 말입니다. 큰 아이디얼이 작은 아이디얼의 약수입니다. 그러면 아이디얼의 계산은 지수라는 정수들의 덧셈과 크기 비교로 바뀝니다. (6)에서도 원소 하나로 거의 다 맞춘 뒤 남은 유한 개의 자리만 다른 원소 하나로 맞춥니다.

## 증명

:::idea
소 아이디얼마다 $D_P$에서 지수를 읽는다. 곱 $\prod P_i^{e_i}$를 극대 아이디얼 $M$에서의 분수환으로 옮기면 $M$과 다른 인수는 모두 전체가 되므로, 두 아이디얼이 자리마다 같은지 볼 수 있다.
:::

:::hint
$Q$와 $M$이 서로 다른 극대 아이디얼이면 $QD_M$은 무엇인가요?
:::

:::hint
(6) $a$를 품는 소 아이디얼은 유한 개입니다. 그 자리마다 지수가 꼭 $e_P(I)$인 $b$를 중국인의 나머지 정리로 찾으세요.
:::

:::proof
$D$가 [[field|체]]이면 $\{0\}$이 아닌 아이디얼은 $D$뿐이고 $\{0\}$이 아닌 소 아이디얼은 없다. (1)–(3)과 (6)은 $r = s = 0$, $L = D$, $b = 0$으로 성립하고, (4)의 $I$는 없으며, 체는 유일 인수분해 정역이고 주 아이디얼 정역이다. 아래에서 $D$는 체가 아니라고 하자. 그러면 $\{0\}$이 아닌 소 아이디얼은 정확히 $D$의 극대 아이디얼이다.

(가) $P$와 $Q$가 $\{0\}$이 아닌 서로 다른 소 아이디얼이면 $QD_P = D_P$이다. $Q$가 극대이므로 $Q \not\subseteq P$이고, 분수환의 아이디얼과 소 아이디얼의 (2)에 의한 것이다. 같은 항목의 (5)에 의해 곱은 분수환으로 옮긴 것의 곱이 되므로, $Q_1, \dots, Q_s$가 서로 다르고 $J = Q_1^{a_1} \cdots Q_s^{a_s}$, $a_j \ge 0$이면 $e_{Q_j}(J) = a_j$이고, $P$가 어느 $Q_j$와도 다르면 $e_P(J) = 0$이다.

**1.** $e_P(I) = 0$인 것은 $ID_P = D_P$인 것이고, 분수환의 아이디얼과 소 아이디얼의 (2)에 의해 $I \not\subseteq P$인 것이다. $I = D$이면 $I \subseteq P$인 $P$가 없다. $I \ne D$이고 $I \subseteq P$라 하자. [[minimal-prime-ideals|극소 소 아이디얼]]의 (2)에 의해 $P' \subseteq P$인 $I$ 위의 극소 소 아이디얼 $P'$이 있고, $I \ne \{0\}$이므로 $P' \ne \{0\}$이다. $P'$은 극대이므로 $P = P'$이다. 따라서 $I \subseteq P$인 $P$는 모두 $I$ 위의 극소 소 아이디얼이고, 같은 (2)에 의해 유한 개이다.

$J = P_1^{e_{P_1}(I)} \cdots P_r^{e_{P_r}(I)}$라 하자. (가)와 앞 문단에 의해 $D$의 모든 극대 아이디얼 $M$에서 $e_M(J) = e_M(I)$, 곧 $JD_M = ID_M$이다. [[local-global-principle-for-modules|극대 아이디얼마다 확인하기]]의 (3)에 의해 $I = J$이다. 거꾸로 $I = Q_1^{a_1} \cdots Q_s^{a_s}$이면 (가)에 의해 $e_{Q_j}(I) = a_j \ge 1$이고 다른 $P$에서는 $e_P(I) = 0$이다.

**2.** (i) $(IJ)D_P = (ID_P)(JD_P) = (PD_P)^{e_P(I) + e_P(J)}$이다. 뒤의 문장은 (1)의 첫 식에서 나온다.

(ii) $I \subseteq J$이면 $ID_P \subseteq JD_P$이고, 이산 값매김환의 (4)의 (i)에 의해 $e_P(I) \ge e_P(J)$이다. 모든 $P$에서 $e_P(I) \ge e_P(J)$라 하자. $I$를 포함하는 $P_1, \dots, P_r$에 대하여 $L = \prod_{i=1}^{r} P_i^{e_{P_i}(I) - e_{P_i}(J)}$라 하면, (가)와 (i)에 의해 모든 $P$에서 $e_P(JL) = e_P(I)$이다($I \not\subseteq P$이면 $e_P(I) = e_P(J) = 0$이다). (i)에 의해 $I = JL$이다. $I = JL$이면 $I \subseteq J$이다([[product-of-ideals|아이디얼의 곱]]).

**3.** (2)의 (i)에 의해 모든 $P$에서 $e_P(J) = e_P(J')$이므로 $J = J'$이다. $a \in I$, $a \ne 0$이면 $aD \subseteq I$이므로 (2)의 (ii)에 의해 $aD = IL$인 $L$이 있다.

**4.** $r \ge 1$이다. 서로 다른 $P_i$는 극대이므로 [[comaximal-ideals|서로소인 아이디얼]]의 (7)과 (3)에 의해 $P_1^{e_1}, \dots, P_r^{e_r}$은 쌍마다 서로소이고, 같은 항목의 (2)와 (4)의 (ii)에 의해 그 교집합은 곱과 같다. [[primary-ideal|준소 아이디얼]]의 (2)에 의해 $P_i^{e_i}$는 $P_i$-준소이고, 근기 $P_1, \dots, P_r$은 서로 다르다. $r \ge 2$이고 $P_i^{e_i}$를 뺀 나머지의 교집합이 $P_i^{e_i}$에 포함된다면, 나머지의 곱이 $P_i$에 포함되므로 아이디얼의 유한 곱과 거듭제곱의 (9)에 의해 $P_j \subseteq P_i$인 $j \ne i$가 있고, $P_j$가 극대이므로 $P_j = P_i$가 되어 모순이다.

**5.** $D$가 주 아이디얼 정역이라 하자. $D$의 $0$이 아니고 가역원이 아닌 원소 가운데 기약원 분해를 갖지 않는 것이 있다면, 그런 원소 $a$에 대한 $aD$ 전체의 집합에는 [[maximal-condition-on-submodules|극대 조건]]에 의해 극대 원소 $aD$가 있다. $a$는 기약원이 아니므로 $a = bc$이고 $b$, $c$는 가역원이 아니다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (1)과 (2)에 의해 $aD \subseteq bD$, $aD \ne bD$이므로 $b$는 기약원 분해를 갖고 $c$도 마찬가지이다. 두 분해를 이어 붙이면 $a$의 분해가 되어 모순이다. 따라서 [[factorization-in-principal-ideal-domains|주 아이디얼 정역의 인수분해]]의 (2)에 의해 $D$는 유일 인수분해 정역이다.

거꾸로 $D$가 유일 인수분해 정역이라 하자. $P$가 $\{0\}$이 아닌 소 아이디얼이면 [[height-of-a-prime-ideal|소 아이디얼의 높이]]의 (6)의 (i)에 의해 $P$에 속하는 기약원 $p$가 있다. [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)와 정역의 나누어떨어짐과 기약원의 (7)에 의해 $pD$는 $\{0\}$이 아닌 소 아이디얼이고, 따라서 극대이다. $pD \subseteq P$이므로 $P = pD$이다. (1)과 아이디얼의 유한 곱과 거듭제곱의 (7)에 의해 $\{0\}$이 아닌 모든 아이디얼은 주 아이디얼이다. $\{0\} = 0D$도 그렇다.

**6.** $aD$를 포함하는 $\{0\}$이 아닌 소 아이디얼 전체를 $P_1, \dots, P_r$이라 하고 $e_i = e_{P_i}(I)$라 하자. $r = 0$이면 (1)에 의해 $aD = D$이고 $I = D$이므로 $b = 0$으로 둔다. $r \ge 1$이라 하자. (1)의 유일성에 의해 $P_i^{e_i+1} \ne P_i^{e_i}$이므로 $x_i \in P_i^{e_i}$, $x_i \notin P_i^{e_i+1}$인 $x_i$가 있다. $P_1^{e_1+1}, \dots, P_r^{e_r+1}$은 쌍마다 서로소이므로 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 모든 $i$에서 $b - x_i \in P_i^{e_i+1}$인 $b \in D$가 있다. 그러면 $b \in P_i^{e_i}$이고 $b \notin P_i^{e_i+1}$이다.

$J = aD + bD$라 하고 극대 아이디얼 $M$마다 $JD_M = ID_M$임을 보이자. $M$이 어느 $P_i$와도 다르면 $a \notin M$이므로 $aD_M = D_M$이고, $a \in I \cap J$이므로 $JD_M = D_M = ID_M$이다. $M = P_i$라 하자. $P_i$가 극대이므로 [[symbolic-power-of-a-prime-ideal|소 아이디얼의 기호적 거듭제곱]]의 (3)과 (1)에 의해, $n \ge 0$일 때 $\frac{b}{1} \in P_i^nD_{P_i}$인 것은 $b \in P_i^n$인 것과 같다. 따라서 $D_{P_i}$의 값매김에서 $\frac{b}{1}$의 값은 꼭 $e_i$이고 $bD_{P_i} = (P_iD_{P_i})^{e_i}$이다. $a \in I$이므로 $aD_{P_i} \subseteq ID_{P_i} = (P_iD_{P_i})^{e_i}$이다. 분수환의 아이디얼과 소 아이디얼의 (5)에 의해 $JD_{P_i} = aD_{P_i} + bD_{P_i} = (P_iD_{P_i})^{e_i} = ID_{P_i}$이다. 극대 아이디얼마다 확인하기의 (3)에 의해 $I = J$이고, 특히 $b \in I$이다.
:::

## 예시와 반례

:::example[ℤ 의 아이디얼 360ℤ]
$360 = 2^3 \cdot 3^2 \cdot 5$이므로 $360\mathbb{Z}$에서 $2\mathbb{Z}$, $3\mathbb{Z}$, $5\mathbb{Z}$의 지수는 $3$, $2$, $1$이고 다른 소 아이디얼의 지수는 $0$입니다. $360\mathbb{Z} \subseteq 12\mathbb{Z}$이고 $360\mathbb{Z} = (12\mathbb{Z})(30\mathbb{Z})$입니다. 지수로는 $(3, 2, 1) = (2, 1, 0) + (1, 1, 1)$입니다.
:::

:::example[원소의 분해가 여럿인 환]
$D = \iota(\mathbb{Z})[\sqrt{-5}]$에서 $P = 2D + (1 + \sqrt{-5})D$라 합시다($\iota$를 쓰지 않고 적습니다). $P^2$은 $4$, $2 + 2\sqrt{-5}$, $(1 + \sqrt{-5})^2 = -4 + 2\sqrt{-5}$로 생성됩니다. 셋 모두 $2$의 배수이고, $(2 + 2\sqrt{-5}) - (-4 + 2\sqrt{-5}) = 6$과 $4$에서 $2$를 얻으므로 $P^2 = 2D$입니다. $2$는 기약원이지만 $2D$는 소 아이디얼이 아니라 소 아이디얼의 제곱입니다. $P$는 (6)이 말하는 대로 원소 둘로 생성되고, 주 아이디얼은 아닙니다.
:::

:::counterexample[데데킨트 정역이 아니면 품어도 나누지 않는다]
$k$가 체일 때 $k[X, Y]$에서 $(X) \subseteq (X, Y)$이지만 $(X) = (X, Y)L$인 아이디얼 $L$은 없습니다. 있다면 $L \subseteq (X)$가 됩니다. $Y$와 $L$의 원소의 곱이 $X$로 나누어떨어지기 때문입니다. 그러면 $(X, Y)L$의 원소는 $X \cdot (X, Y)$에 속하는데 $X$는 여기에 속하지 않습니다. $(X^2, Y)$처럼 소 아이디얼의 거듭제곱의 곱이 아닌 아이디얼도 있습니다.
:::

:::counterexample[(3)의 소거에서 I 가 {0} 이면]
$I = \{0\}$이면 모든 $J$, $J'$에서 $IJ = IJ'$입니다. 이 항목의 아이디얼이 모두 $\{0\}$이 아니라고 약속한 까닭입니다. $\{0\}$에는 지수도 정하지 않습니다.
:::

## 확인 질문

:::check[I + J 와 I ∩ J 에서 P 의 지수는 무엇인가?]
$I + J$에서는 $e_P(I)$와 $e_P(J)$의 최솟값, $I \cap J$에서는 최댓값입니다. 합과 교집합은 $D_P$로 옮겨도 합과 교집합이고, $D_P$의 아이디얼은 한 줄로 늘어서 있어서 합은 큰 쪽, 교집합은 작은 쪽과 같습니다. 큰 아이디얼의 지수가 작습니다.
:::

:::check[데데킨트 정역의 소 아이디얼이 유한 개이면 어떤 환인가?]
주 아이디얼 정역입니다. $P_1, \dots, P_r$이 $\{0\}$이 아닌 소 아이디얼 전체일 때, $I$에서의 지수 $e_i$에 맞추어 (6)의 증명처럼 $b$를 고르면 모든 자리에서 $bD$와 $I$가 같아서 $I = bD$입니다. 다른 자리를 맞출 $a$가 필요하지 않습니다.
:::
