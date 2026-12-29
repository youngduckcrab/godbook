---
title: 분수환의 아이디얼과 소 아이디얼
title_en: Ideals and Prime Ideals of a Ring of Fractions
aliases: [국소화의 소 아이디얼, ideals of a localization, primes of a localization, extension and contraction of ideals]
kind: theorem
field: ring-theory
msc: ["13B30", "13A15"]
level: undergrad
summary: 분수환 S⁻¹R 의 아이디얼은 모두 R 의 아이디얼 I 에서 온 S⁻¹I 꼴이고, S⁻¹R 의 소 아이디얼은 S 와 만나지 않는 R 의 소 아이디얼과 하나씩 짝지어진다. 극대 조건과 뇌터 환이라는 성질은 분수환으로 옮겨 간다.
requires: [ring, ideal, field, submodule, generated-submodule, finite-products-in-a-commutative-ring, maximal-and-prime-ideals, quotient-ring, product-of-ideals, product-of-finitely-many-ideals, radical-of-an-ideal, principal-ideal-domain, noetherian-ring, maximal-condition-on-submodules, monic-relation-of-an-endomorphism, ring-of-fractions, universal-property-of-the-ring-of-fractions, module-of-fractions, exactness-of-fractions]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Localization, Lemma 02C9, algebra.tex:1440–1451; Proposition 00CT, algebra.tex:1379–1415; Proposition 02C6, algebra.tex:1275–1296; 절 The spectrum of a ring, Lemma 00E3, algebra.tex:3169–3211; 절 Noetherian rings, Lemma 00FN, algebra.tex:5997–6032"
    checked: original
    note: "(1)의 (ii)는 Lemma 02C9, (4)는 Proposition 00CT, (3)은 Lemma 00E3, (7)의 뇌터 환 부분은 Lemma 00FN 에 해당한다. 출처의 00E3 은 S⁻¹R 의 소 아이디얼 전체와 S 와 만나지 않는 R 의 소 아이디얼 전체 사이의 전단사를 위상과 함께 적고, 이 항목은 집합 사이의 짝과 포함관계만 적는다. 출처는 확장한 아이디얼을 S⁻¹I 로 쓰며 이 항목도 그 표기를 쓴다. (7)의 극대 조건 부분은 부분가군의 짝이 포함관계를 지킨다는 것으로 직접 보였다. 출처는 뇌터 환을 모든 아이디얼이 유한생성인 환으로 정하고, 이 사이트의 뇌터 환과 같다. (6)은 Proposition 02C6 과 견줄 수 있고, 두 번째 분모의 집합이 상 전체가 아니라 소 아이디얼의 바깥인 경우를 다룬다. (5)와 (6)은 정의에서 바로 증명했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 국소화와 국소환의 진술을 끝의 경우와 인용한 번호로 다시 따지고 출처 메모를 원문과 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이고 $S$가 $0 \notin S$인 곱셈에 닫힌 집합이라 하자. $S^{-1}R$, $\lambda_S$, $R_P$는 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것이다. $R$의 [[ideal|아이디얼]]은 $R$-가군 $R$의 [[submodule|부분가군]]이므로, 아이디얼 $I$에 대하여 [[exactness-of-fractions|분수가군과 부분가군·몫가군]]의 (2)의
$$
S^{-1}I = \Bigl\{\frac{a}{s} : a \in I,\ s \in S\Bigr\} \subseteq S^{-1}R
$$
가 있다. $S = R - P$이면 $IR_P$로도 쓴다. 극대 아이디얼과 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것, 아이디얼의 곱 $IJ$와 거듭제곱 $I^n$은 [[product-of-ideals|아이디얼의 곱]]과 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것, 근기 $\operatorname{rad} I$는 [[radical-of-an-ideal|아이디얼의 근기]]의 것이다. 아래에서 $I$, $I'$은 $R$의 아이디얼이다.

1. (아이디얼)
   - (i) $S^{-1}I$는 $S^{-1}R$의 아이디얼이다. $I$가 $a_1, \dots, a_n$으로 생성되면 $S^{-1}I$는 $\frac{a_1}{1}, \dots, \frac{a_n}{1}$로 생성된다. 특히 $I = aR$이면 $S^{-1}I = \frac{a}{1}S^{-1}R$이다.
   - (ii) $J$가 $S^{-1}R$의 아이디얼이면 $\lambda_S^{-1}(J)$는 $R$의 아이디얼이고 $J = S^{-1}\bigl(\lambda_S^{-1}(J)\bigr)$이다. $J'$도 $S^{-1}R$의 아이디얼이면, $J \subseteq J'$인 것은 정확히 $\lambda_S^{-1}(J) \subseteq \lambda_S^{-1}(J')$일 때이다.
   - (iii) $\frac{a}{t} \in S^{-1}I$인 것은 정확히 $sa \in I$인 $s \in S$가 있을 때이다. 따라서 $\lambda_S^{-1}(S^{-1}I) = \{a \in R : sa \in I$인 $s \in S$가 있다$\}$이다.
2. (진아이디얼) $S^{-1}I = S^{-1}R$인 것은 정확히 $I \cap S \ne \emptyset$일 때이다.
3. (소 아이디얼)
   - (i) $P$가 $P \cap S = \emptyset$인 $R$의 소 아이디얼이면 $S^{-1}P$는 $S^{-1}R$의 소 아이디얼이다. 이때 $a \in R$, $s \in S$에 대하여 $\frac{a}{s} \in S^{-1}P$인 것은 정확히 $a \in P$일 때이고, $\lambda_S^{-1}(S^{-1}P) = P$이다.
   - (ii) $P$를 $S^{-1}P$로 보내는 함수는 $S$와 만나지 않는 $R$의 소 아이디얼 전체에서 $S^{-1}R$의 소 아이디얼 전체로 가는 전단사이고, 그 역함수는 $J$를 $\lambda_S^{-1}(J)$로 보낸다. 두 함수 모두 포함관계를 지킨다.
   - (iii) $P$가 $R$의 소 아이디얼이면, $R_P$의 소 아이디얼은 정확히 $Q \subseteq P$인 $R$의 소 아이디얼 $Q$에 대한 $QR_P$이다.
4. (몫환) $I \cap S = \emptyset$이면 $\overline{S} = \{s + I : s \in S\}$는 $0$을 원소로 갖지 않는 [[quotient-ring|몫환]] $R/I$의 곱셈에 닫힌 집합이고, 모든 $a \in R$과 $s \in S$에서 $\frac{a + I}{s + I}$를 $\frac{a}{s} + S^{-1}I$로 보내는 함수 $\overline{S}^{-1}(R/I) \to S^{-1}R/S^{-1}I$가 정확히 하나 있으며, 그것은 환 동형사상이다.
5. (연산) $S^{-1}(I + I') = S^{-1}I + S^{-1}I'$, $S^{-1}(I \cap I') = S^{-1}I \cap S^{-1}I'$, $S^{-1}(II') = (S^{-1}I)(S^{-1}I')$이다. $0$ 이상인 모든 정수 $n$에서 $S^{-1}(I^n) = (S^{-1}I)^n$이고, $S^{-1}(\operatorname{rad} I) = \operatorname{rad}(S^{-1}I)$이다.
6. (소 아이디얼에서 다시 분수) $Q$가 $Q \cap S = \emptyset$인 $R$의 소 아이디얼이면, 모든 $a \in R$과 $t \in R - Q$에서 $\frac{a}{t}$를 $\frac{a/1}{t/1}$로 보내는 함수 $R_Q \to (S^{-1}R)_{S^{-1}Q}$가 정확히 하나 있고, 그것은 환 동형사상이다.
7. (유한성)
   - (i) $R$이 [[maximal-condition-on-submodules|극대 조건]]을 가지면 $S^{-1}R$도 극대 조건을 갖는다.
   - (ii) $R$이 [[noetherian-ring|뇌터 환]]이면 $S^{-1}R$도 뇌터 환이다.
   - (iii) $R$이 [[principal-ideal-domain|주 아이디얼 정역]]이면 $S^{-1}R$도 주 아이디얼 정역이다.
:::

:::english
Let $R$ be a commutative ring with unity and let $S$ be a multiplicative subset with $0 \notin S$. $S^{-1}R$, $\lambda_S$ and $R_P$ are as in rings of fractions. An ideal of $R$ is a submodule of the $R$-module $R$, so for an ideal $I$ we have, by (2) of exactness of fractions,
$$
S^{-1}I = \Bigl\{\frac{a}{s} : a \in I,\ s \in S\Bigr\} \subseteq S^{-1}R.
$$
If $S = R - P$ we also write $IR_P$. Maximal and prime ideals, products $IJ$ and powers $I^n$ of ideals, and radicals $\operatorname{rad} I$ are as in the corresponding items. Below, $I$ and $I'$ are ideals of $R$.

1. (Ideals)
   - (i) $S^{-1}I$ is an ideal of $S^{-1}R$. If $I$ is generated by $a_1, \dots, a_n$, then $S^{-1}I$ is generated by $\frac{a_1}{1}, \dots, \frac{a_n}{1}$. In particular, if $I = aR$ then $S^{-1}I = \frac{a}{1}S^{-1}R$.
   - (ii) If $J$ is an ideal of $S^{-1}R$, then $\lambda_S^{-1}(J)$ is an ideal of $R$ and $J = S^{-1}\bigl(\lambda_S^{-1}(J)\bigr)$. If $J'$ is also an ideal of $S^{-1}R$, then $J \subseteq J'$ exactly when $\lambda_S^{-1}(J) \subseteq \lambda_S^{-1}(J')$.
   - (iii) $\frac{a}{t} \in S^{-1}I$ exactly when there is $s \in S$ with $sa \in I$. Hence $\lambda_S^{-1}(S^{-1}I) = \{a \in R :$ there is $s \in S$ with $sa \in I\}$.
2. (Proper ideals) $S^{-1}I = S^{-1}R$ exactly when $I \cap S \ne \emptyset$.
3. (Prime ideals)
   - (i) If $P$ is a prime ideal of $R$ with $P \cap S = \emptyset$, then $S^{-1}P$ is a prime ideal of $S^{-1}R$. In this case, for $a \in R$ and $s \in S$, $\frac{a}{s} \in S^{-1}P$ exactly when $a \in P$, and $\lambda_S^{-1}(S^{-1}P) = P$.
   - (ii) The function sending $P$ to $S^{-1}P$ is a bijection from the set of prime ideals of $R$ not meeting $S$ to the set of prime ideals of $S^{-1}R$, and its inverse sends $J$ to $\lambda_S^{-1}(J)$. Both functions preserve inclusion.
   - (iii) If $P$ is a prime ideal of $R$, then the prime ideals of $R_P$ are exactly the $QR_P$ for prime ideals $Q$ of $R$ with $Q \subseteq P$.
4. (Quotient rings) If $I \cap S = \emptyset$, then $\overline{S} = \{s + I : s \in S\}$ is a multiplicative subset of the quotient ring $R/I$ not containing $0$, and there is exactly one function $\overline{S}^{-1}(R/I) \to S^{-1}R/S^{-1}I$ sending $\frac{a + I}{s + I}$ to $\frac{a}{s} + S^{-1}I$ for all $a \in R$ and $s \in S$; it is a ring isomorphism.
5. (Operations) $S^{-1}(I + I') = S^{-1}I + S^{-1}I'$, $S^{-1}(I \cap I') = S^{-1}I \cap S^{-1}I'$ and $S^{-1}(II') = (S^{-1}I)(S^{-1}I')$. For every integer $n \ge 0$, $S^{-1}(I^n) = (S^{-1}I)^n$, and $S^{-1}(\operatorname{rad} I) = \operatorname{rad}(S^{-1}I)$.
6. (Fractions again at a prime ideal) If $Q$ is a prime ideal of $R$ with $Q \cap S = \emptyset$, there is exactly one function $R_Q \to (S^{-1}R)_{S^{-1}Q}$ sending $\frac{a}{t}$ to $\frac{a/1}{t/1}$ for all $a \in R$ and $t \in R - Q$, and it is a ring isomorphism.
7. (Finiteness)
   - (i) If $R$ has the maximal condition, then so does $S^{-1}R$.
   - (ii) If $R$ is a Noetherian ring, then so is $S^{-1}R$.
   - (iii) If $R$ is a principal ideal domain, then so is $S^{-1}R$.
:::

## 직관

분모를 허락하면 $R$의 아이디얼 가운데 일부가 구별되지 않게 됩니다. $S$의 원소를 품은 아이디얼은 가역원을 품게 되어 환 전체로 부풀고, 이것이 (2)입니다. 남는 것은 $S$를 피하는 아이디얼이고, 그 가운데서도 $S$의 원소를 곱해 $I$ 안으로 들어오는 원소까지 넣은 아이디얼만 새 환에서 구별됩니다.

소 아이디얼에서는 이 사정이 단순해집니다. $sa \in P$이고 $s \notin P$이면 $a \in P$이므로 더 넣을 원소가 없습니다. 그래서 $S$를 피하는 소 아이디얼은 하나도 합쳐지지 않고 그대로 살아남습니다. 지도에 비유하면, 분수환을 만드는 일은 $S$와 만나는 소 아이디얼을 지도에서 지우고 나머지 지점과 그 포함관계는 그대로 두는 것입니다.

$S = R - P$이면 살아남는 것은 $P$ 안에 들어 있는 소 아이디얼뿐입니다. 반대로 몫환 $R/P$의 소 아이디얼은 $P$를 품는 소 아이디얼입니다. 앞의 것은 $P$의 아래쪽만, 뒤의 것은 위쪽만 남깁니다. 두 가지를 함께 쓰면 두 소 아이디얼 사이만 떼어 볼 수 있습니다.

## 증명

:::idea
[[exactness-of-fractions|분수가군과 부분가군·몫가군]]의 결과를 $M = R$에 쓰면 (1)과 (5)의 대부분이 나온다. 소 아이디얼에서는 $sa \in P$에서 $a \in P$가 나온다는 것을 더한다.
:::

:::hint
(3) $\frac{a}{s} \cdot \frac{b}{t} \in S^{-1}P$이면 $uab \in P$인 $u \in S$가 있습니다.
:::

:::hint
(4)와 (6)은 [[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]의 (2)의 (i)로 확인하세요.
:::

:::proof
"완전성"은 [[exactness-of-fractions|분수가군과 부분가군·몫가군]]을, "보편 성질"은 [[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]을 가리킨다.

**1.** $M = R$이면 분수가군은 $S^{-1}R$이고([[module-of-fractions|분수가군]]의 (1)의 (iv)) $\lambda_M = \lambda_S$이다. 그 부분가군은 아이디얼이므로 (i)의 첫 문장은 완전성의 (2), 생성원에 관한 문장은 분수가군의 (4)의 (i)을 $M = I$에 쓴 것이다($S^{-1}R$-가군 안에서 생성한 부분가군은 [[generated-submodule|생성한 부분가군]]의 (5)의 (i)에 의해 생성한 아이디얼이다). (ii)와 (iii)은 완전성의 (5)와 (2)의 (ii)이다.

**2.** $S^{-1}I = S^{-1}R$인 것은 정확히 $\frac{1}{1} \in S^{-1}I$일 때이고, (1)의 (iii)에 의해 이것은 $s = s1 \in I$인 $s \in S$가 있다는 것이다.

**3.** (i) $\frac{a}{s} \in S^{-1}P$이면 $ua \in P$인 $u \in S$가 있고, $u \notin P$이므로 $a \in P$이다. 거꾸로는 분명하다. 특히 $\lambda_S^{-1}(S^{-1}P) = P$이다. (2)에 의해 $S^{-1}P$는 진아이디얼이고, $\frac{a}{s} \cdot \frac{b}{t} = \frac{ab}{st} \in S^{-1}P$이면 $ab \in P$이므로 $a \in P$이거나 $b \in P$, 곧 $\frac{a}{s} \in S^{-1}P$이거나 $\frac{b}{t} \in S^{-1}P$이다.

(ii) $J$가 $S^{-1}R$의 소 아이디얼이고 $P = \lambda_S^{-1}(J)$라 하자. $\lambda_S(1) = 1 \notin J$이므로 $P$는 진아이디얼이고, $ab \in P$이면 $\lambda_S(a)\lambda_S(b) \in J$이므로 $a \in P$이거나 $b \in P$이다. $s \in P \cap S$이면 $J$가 가역원 $\lambda_S(s)$를 품어 $J = S^{-1}R$이 되므로 $P \cap S = \emptyset$이다. (1)의 (ii)에 의해 $S^{-1}P = J$이고 (i)에 의해 $\lambda_S^{-1}(S^{-1}P) = P$이므로 두 함수는 서로의 역함수이다. 포함관계를 지키는 것은 정의에서 분명하다.

(iii) $S = R - P$일 때 $Q \cap S = \emptyset$인 것은 $Q \subseteq P$와 같다.

**4.** $1 + I \in \overline{S}$이고 $(s + I)(t + I) = st + I$이다. $s + I = 0$이면 $s \in I \cap S$이므로 $0 \notin \overline{S}$이다. ($I \cap S = \emptyset$이고 $1 \in S$이므로 $I$는 진아이디얼이다.) (2)에 의해 $S^{-1}I$는 진아이디얼이므로 $B = S^{-1}R/S^{-1}I$는 단위원을 갖는 가환환이다. $a \in I$이면 $\frac{a}{1} \in S^{-1}I$이므로 $\theta(a + I) = \frac{a}{1} + S^{-1}I$인 환 준동형 $\theta : R/I \to B$가 있고 $\theta(1 + I) = 1$이다. 보편 성질의 (2)의 (i)의 조건을 $\theta$와 $\overline{S}$에 대해 확인한다. $\theta(s + I)$는 가역원이고 그 역원은 $\frac{1}{s} + S^{-1}I$이다. $B$의 원소 $\frac{a}{s} + S^{-1}I$는 $\theta(a + I)\theta(s + I)^{-1}$이다. $\theta(a + I) = 0$이면 (1)의 (iii)에 의해 $sa \in I$인 $s \in S$가 있고 $(s + I)(a + I) = 0$이다. 따라서 진술의 함수는 환 동형사상이고, 값이 모두 정해져 있으므로 하나뿐이다.

**5.** 합과 교집합은 완전성의 (3), 곱은 완전성의 (4)의 (i)을 $M = I'$에 쓴 것이다. $M = I'$일 때 $II'$은 아이디얼의 곱이고([[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (1)의 (iv)), $(S^{-1}I)(S^{-1}I')$도 그렇다. $I^0 = R$에서 $S^{-1}(I^0) = S^{-1}R = (S^{-1}I)^0$이고, $S^{-1}(I^{n+1}) = S^{-1}(I^nI) = (S^{-1}I)^n(S^{-1}I) = (S^{-1}I)^{n+1}$이므로 귀납법으로 거듭제곱의 등식을 얻는다.

(근기) $a \in \operatorname{rad} I$이고 $a^m \in I$, $m \ge 1$이면 $\bigl(\frac{a}{s}\bigr)^m = \frac{a^m}{s^m} \in S^{-1}I$이다. 거꾸로 $\frac{a^m}{s^m} \in S^{-1}I$이면 $ua^m \in I$인 $u \in S$가 있고 $(ua)^m = u^{m-1}(ua^m) \in I$이다. 따라서 $ua \in \operatorname{rad} I$이고 $\frac{a}{s} = \frac{ua}{us} \in S^{-1}(\operatorname{rad} I)$이다.

**6.** $B = (S^{-1}R)_{S^{-1}Q}$라 하고 $a$를 $\frac{a/1}{1}$로 보내는 환 준동형 $\theta : R \to B$와 $T = R - Q$에 보편 성질의 (2)의 (i)을 쓴다. $t \in T$이면 (3)의 (i)에 의해 $\frac{t}{1} \notin S^{-1}Q$이므로 $\theta(t)$는 가역원이다. $B$의 원소는 $\frac{a/s}{b/t}$($a, b \in R$, $s, t \in S$, $\frac{b}{t} \notin S^{-1}Q$)이고 $b \notin Q$이다. 분자와 분모에 $\frac{st}{1}$을 곱하면($st \in S$이고 $S \cap Q = \emptyset$이므로 $\frac{st}{1} \notin S^{-1}Q$이다)
$$
\frac{a/s}{b/t} = \frac{(ta)/1}{(sb)/1} = \theta(ta)\,\theta(sb)^{-1}
$$
이고 $sb \in T$이다. $\theta(a) = 0$이면 $\frac{b}{t} \cdot \frac{a}{1} = 0$이고 $b \notin Q$인 $b \in R$, $t \in S$가 있고, 다시 $uba = 0$인 $u \in S$가 있으며 $ub \in T$이다. 따라서 $\frac{a}{t}$를 $\theta(a)\theta(t)^{-1} = \frac{a/1}{t/1}$로 보내는 함수는 환 동형사상이다.

**7.** (i) $\mathcal{S}$가 $S^{-1}R$의 아이디얼로 이루어진 공집합이 아닌 집합이라 하자. $R$의 아이디얼의 집합 $\{\lambda_S^{-1}(J) : J \in \mathcal{S}\}$는 공집합이 아니므로 극대 원소 $\lambda_S^{-1}(J_0)$($J_0 \in \mathcal{S}$)을 갖는다. $J \in \mathcal{S}$이고 $J_0 \subseteq J$이면 $\lambda_S^{-1}(J_0) \subseteq \lambda_S^{-1}(J)$이므로 둘은 같고, (1)의 (ii)에 의해 $J_0 = J$이다. 따라서 $J_0$은 $\mathcal{S}$의 극대 원소이다.

(ii) $S^{-1}R$의 아이디얼 $J$에 대하여 $\lambda_S^{-1}(J)$가 유한생성이므로 (1)의 (i), (ii)에 의해 $J$도 유한생성이다.

(iii) $S^{-1}R$은 정역이고(분수환의 (6)), $S^{-1}R$의 아이디얼 $J$에 대하여 $\lambda_S^{-1}(J) = aR$인 $a \in R$이 있으므로 $J = \frac{a}{1}S^{-1}R$이다.
:::

## 예시와 반례

:::example[ℤ 에서 2 와 3 을 피하는 정수를 분모로 허락하기]
$S$가 $2$로도 $3$으로도 나누어떨어지지 않는 정수 전체라 합시다. $S$는 곱셈에 닫힌 집합입니다. $\mathbb{Z}$의 소 아이디얼은 $\{0\}$과 소수 $p$에 대한 $p\mathbb{Z}$이고, $p \ne 2, 3$이면 $p \in S$이므로 $p\mathbb{Z}$는 $S$와 만납니다. (3)에 의해 $S^{-1}\mathbb{Z}$의 소 아이디얼은 $\{0\}$, $S^{-1}(2\mathbb{Z})$, $S^{-1}(3\mathbb{Z})$의 셋입니다.

(7)의 (iii)에 의해 $S^{-1}\mathbb{Z}$는 주 아이디얼 정역입니다. $\frac{a}{1}$이 생성하는 아이디얼은 $a$에서 $2$와 $3$의 지수만 남긴 수가 생성하는 것과 같습니다. $5$와 $7$ 같은 소수는 가역원이 되기 때문입니다.
:::

:::example[두 소 아이디얼 사이만 떼어 보기]
$F$가 체이고 $R = F[X]$, $P = XF[X]$라 합시다. $R_P$의 소 아이디얼은 (3)의 (iii)에 의해 $P$에 포함된 소 아이디얼 $\{0\}$과 $P$에서 온 둘뿐입니다. (4)를 $I = P$에 쓰면 $R_P/PR_P$는 $R/P$에서 $0$이 아닌 원소를 모두 분모로 허락한 환과 동형이고, $R/P$는 $X$에 $0$을 대입하는 준동형으로 이미 체 $F$와 동형이므로 이 환은 $F$와 동형입니다.
:::

:::counterexample[옮겼다가 되돌리면 커지는 아이디얼 6ℤ]
$R = \mathbb{Z}$, $S = \{2^n : n \ge 0\}$, $I = 6\mathbb{Z}$이면 $I \cap S = \emptyset$이므로 $S^{-1}I$는 진아이디얼입니다. 그러나 (1)의 (iii)에 의해 $\lambda_S^{-1}(S^{-1}I) = 3\mathbb{Z} \ne I$입니다. $2 \cdot 3 \in I$이기 때문입니다. $6\mathbb{Z}$와 $3\mathbb{Z}$는 $S^{-1}\mathbb{Z}$에서 같은 아이디얼을 줍니다.
:::

:::counterexample[극대 아이디얼이 극대로 남지 않는 경우]
$R = \mathbb{Z}$, $P = \{0\}$이면 $R_P$는 체이고 극대 아이디얼은 $\{0\}$입니다. 이것을 되돌린 $\lambda_S^{-1}(\{0\}) = \{0\}$은 $\mathbb{Z}$의 극대 아이디얼이 아닙니다. (3)의 짝은 소 아이디얼을 소 아이디얼로 보내지만 언제나 극대 아이디얼을 극대 아이디얼로 보내는 것은 아닙니다.
:::

## 확인 질문

:::check[R_P 의 소 아이디얼이 하나뿐이려면 P 는 어떤 소 아이디얼이어야 하는가?]
(3)의 (iii)에 의해 $P$에 포함되는 $R$의 소 아이디얼이 $P$ 자신뿐이어야 합니다. $R$이 정역이면 $\{0\}$이 소 아이디얼이므로 $P = \{0\}$일 때뿐입니다.
:::

:::check[ℤ 에서 S 가 홀수 전체일 때 S⁻¹(12ℤ) 는 어떤 거듭제곱인가?]
$3 \in S$이고 $3 \cdot 4 = 12$이므로 $S^{-1}(12\mathbb{Z}) = S^{-1}(4\mathbb{Z})$입니다. $4\mathbb{Z} = (2\mathbb{Z})^2$이므로 (5)에 의해 이것은 $\bigl(S^{-1}(2\mathbb{Z})\bigr)^2$입니다.
:::
