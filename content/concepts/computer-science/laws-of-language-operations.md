---
title: 언어 연산의 법칙
title_en: Laws of Language Operations
aliases: [이어 붙이기의 분배법칙, 별의 법칙, laws of concatenation, laws of the Kleene star]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 언어의 이어 붙이기는 결합법칙을 만족하고 합집합에는 양쪽에서 분배되지만 교집합에는 분배되지 않는다. 거듭제곱의 지수 법칙과, 별을 첫 조각이나 끝 조각에서 푸는 식, 별의 별, 합집합의 별에 관한 등식을 보인다.
requires: [formal-language, string-of-symbols, set-operations, family-of-sets, subset, mathematical-induction]
proof: full
sources:
  - ref: wingbrant-regular-languages-derivatives
    loc: "1.2절, Theorem 3, p.7; 1.3절, Theorem 6–8, Corollary 1, p.9, Corollary 2, p.10; 3장, Example 8, p.27"
    checked: original
    note: "(1)과 (5)의 앞의 두 줄은 출처의 Theorem 3, 6, 7 과 같다. 출처의 식 (1.19)는 이어 붙이기가 교집합에도 분배된다고 적는다. 이 항목은 합집합의 분배만 등식으로, 교집합은 한쪽 포함 관계로 진술하고 (3)에 두 쪽이 다른 세 언어를 적는다. (5)의 셋째 줄은 Theorem 8 과 Corollary 2 이다. 출처는 Theorem 8 을 거듭제곱의 조각으로 보이고, 이 항목은 별의 닫힘으로 보인다. 확인 질문 'ε 이 L 의 원소이면 L⁺ 와 별은 어떤 관계일까요?'는 Corollary 1 과 같은 사실이고, 예시 '두 글자의 단어를 덩어리로 묶기'의 두 언어가 같다는 것은 Example 8 c)에 있다."
  - ref: mathlib4-formal-languages
    loc: "Mathlib/Computability/Language.lean:224 (iSup_mul), 228 (mul_iSup), 272 (mul_self_kstar_comm), 276 (one_add_self_mul_kstar_eq_kstar), 281 (one_add_kstar_mul_self_eq_kstar)"
    checked: original
    note: "(2)의 임의의 합집합에 대한 양쪽 분배와 (5)의 앞의 등식들에 해당한다."
  - ref: afp-formal-languages
    loc: "Regular_Set.thy:50 (conc_mono), 59 (conc_assoc), 62 (conc_Un_distrib), 67 (conc_UNION_distrib), 146 (lang_pow_add), 207 (conc_star_star), 210 (conc_star_comm), 243 (star_idemp), 246 (star_unfold_left)"
    checked: original
    note: "(1)은 conc_assoc, (2)는 conc_Un_distrib 와 conc_UNION_distrib, (4)는 lang_pow_add, (5)는 star_unfold_left, conc_star_comm, conc_star_star, star_idemp, (8)의 이어 붙이기는 conc_mono 에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음. 보완: 정규표현식 재귀의 정의역, 별의 예의 화살표 방향, 아덴의 급수 조건"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단어와 언어, 이어 붙이기 $LM$, 거듭제곱 $L^n$, 별 $L^{\star}$와 $L^{+}$는 [[formal-language|언어와 언어의 연산]]의 것이고, 집합족의 합집합은 [[family-of-sets|집합족]]의 것이다. $\Sigma$가 알파벳이고 $K, L, M$이 $\Sigma$ 위의 언어라 하자.

1. (결합법칙) $(KL)M = K(LM)$이고 $\{\varepsilon\}L = L = L\{\varepsilon\}$이다.
2. (합집합에 대한 분배법칙) $\mathcal{A}$가 $\Sigma$ 위의 언어들의 집합이면
   $$
   \begin{aligned}
   K \bigcup \mathcal{A} &= \bigcup \{KA : A \in \mathcal{A}\}, \\
   \bigl(\bigcup \mathcal{A}\bigr) K &= \bigcup \{AK : A \in \mathcal{A}\}
   \end{aligned}
   $$
   이다. 특히 $K(L \cup M) = KL \cup KM$이고 $(L \cup M)K = LK \cup MK$이다.
3. (교집합) $K(L \cap M) \subseteq KL \cap KM$이고 $(L \cap M)K \subseteq LK \cap MK$이다. 등호는 성립하지 않을 수 있다. 글자 $a$에 대해 $K = \{\varepsilon, a\}$, $L = \{a\}$, $M = \{\varepsilon\}$이면 $K(L \cap M) = \emptyset$이고 $KL \cap KM = \{a\}$이다.
4. (지수) $m, n \ge 0$이면 $L^m L^n = L^{m+n}$이다.
5. (별을 풀기)
   $$
   \begin{aligned}
   L^{\star} &= \{\varepsilon\} \cup LL^{\star} = \{\varepsilon\} \cup L^{\star}L, \\
   L^{+} &= LL^{\star} = L^{\star}L, \\
   L^{\star}L^{\star} &= L^{\star} = (L^{\star})^{\star}
   \end{aligned}
   $$
   이다.
6. (밀어 옮기기) $(LM)^{\star}L = L(ML)^{\star}$이다.
7. (합집합의 별) $(L \cup M)^{\star} = (L^{\star}M^{\star})^{\star}$이다.
8. (포함 관계) $K \subseteq L$이면 $KM \subseteq LM$이고 $MK \subseteq ML$이며, 모든 $n \ge 0$에서 $K^n \subseteq L^n$이고 $K^{\star} \subseteq L^{\star}$이다.
:::

:::english
Words and languages, the concatenation $LM$, the powers $L^n$, the star $L^{\star}$ and $L^{+}$ are as in "languages and operations on languages", and unions of families are as in "families of sets". Let $\Sigma$ be an alphabet and let $K, L, M$ be languages over $\Sigma$.

1. (Associativity) $(KL)M = K(LM)$ and $\{\varepsilon\}L = L = L\{\varepsilon\}$.
2. (Distributivity over unions) If $\mathcal{A}$ is a set of languages over $\Sigma$, then
   $$
   \begin{aligned}
   K \bigcup \mathcal{A} &= \bigcup \{KA : A \in \mathcal{A}\}, \\
   \bigl(\bigcup \mathcal{A}\bigr) K &= \bigcup \{AK : A \in \mathcal{A}\}.
   \end{aligned}
   $$
   In particular $K(L \cup M) = KL \cup KM$ and $(L \cup M)K = LK \cup MK$.
3. (Intersections) $K(L \cap M) \subseteq KL \cap KM$ and $(L \cap M)K \subseteq LK \cap MK$. Equality may fail: for a letter $a$, if $K = \{\varepsilon, a\}$, $L = \{a\}$ and $M = \{\varepsilon\}$, then $K(L \cap M) = \emptyset$ and $KL \cap KM = \{a\}$.
4. (Exponents) If $m, n \ge 0$ then $L^m L^n = L^{m+n}$.
5. (Unrolling the star)
   $$
   \begin{aligned}
   L^{\star} &= \{\varepsilon\} \cup LL^{\star} = \{\varepsilon\} \cup L^{\star}L, \\
   L^{+} &= LL^{\star} = L^{\star}L, \\
   L^{\star}L^{\star} &= L^{\star} = (L^{\star})^{\star}.
   \end{aligned}
   $$
6. (Sliding) $(LM)^{\star}L = L(ML)^{\star}$.
7. (Star of a union) $(L \cup M)^{\star} = (L^{\star}M^{\star})^{\star}$.
8. (Inclusions) If $K \subseteq L$, then $KM \subseteq LM$ and $MK \subseteq ML$; moreover $K^n \subseteq L^n$ for all $n \ge 0$, and $K^{\star} \subseteq L^{\star}$.
:::

## 직관

합집합을 더하기, 이어 붙이기를 곱하기로 보면 익숙한 계산과 닮았습니다. $\emptyset$은 $0$, $\{\varepsilon\}$은 $1$의 자리에 있고, 곱은 합에 분배됩니다. 다만 $L \cup L = L$이어서 뺄셈이 없고, 곱하는 순서를 바꿀 수 없습니다.

별은 $1 + x + x^2 + x^3 + \cdots$처럼 생겼습니다. $x$를 하나 묶어 내면 $1 + x(1 + x + x^2 + \cdots)$이고, 이것이 $L^{\star} = \{\varepsilon\} \cup LL^{\star}$입니다. "조각을 하나도 쓰지 않거나, 첫 조각을 떼면 다시 같은 모양이 남는다"는 말입니다.

교집합에서는 왜 등호가 깨질까요? $KL \cap KM$의 단어는 $K$와 $L$의 조각으로도, $K$와 $M$의 조각으로도 나눌 수 있습니다. 그런데 두 번의 나눔에서 자르는 자리가 다를 수 있습니다. (3)의 예에서 $a$는 $\varepsilon \cdot a$로도, $a \cdot \varepsilon$으로도 나뉩니다. 뒤 조각이 서로 다르므로 두 언어에 함께 드는 뒤 조각은 없습니다.

## 증명

:::idea
단어 하나가 양쪽에 든다는 것을 각각 "이렇게 나눌 수 있다"는 문장으로 풀어 견준다. 별에 관한 등식은 거듭제곱에서 먼저 보이고 (2)로 모으거나, 별이 $\varepsilon$을 갖고 이어 붙이기에 닫힌 가장 작은 언어라는 것을 쓴다.
:::

:::hint
$L(LM)$ 꼴의 원소를 모두 $s(tu)$로 적어 봅시다. 단어의 결합법칙이 그대로 언어의 결합법칙이 됩니다.
:::

:::hint
(6)은 $(LM)^n L = L(ML)^n$을 $n$에 대한 귀납법으로 보인 뒤 모든 $n$에 대해 합집합을 만들면 됩니다.
:::

:::hint
(7)의 두 포함 관계에는 언어와 언어의 연산의 (4)를 씁니다. 왼쪽이 오른쪽에 들어 있음을 보이려면, 오른쪽이 $L \cup M$을 포함하는지만 보면 됩니다.
:::

:::proof
번호만 적은 것은 이 항목의 것이다. 귀납법은 [[mathematical-induction|수학적 귀납법]]이다.

**(1)** $(KL)M$의 원소는 정확히 $s \in K$, $t \in L$, $u \in M$으로 $(st)u$ 꼴인 단어이고, $K(LM)$의 원소는 정확히 같은 $s, t, u$로 $s(tu)$ 꼴인 단어이다. [[string-of-symbols|기호열]]의 (3)(iii)에 의해 $(st)u = s(tu)$이다. 뒤의 등식은 언어와 언어의 연산의 (6)이다.

**(2)** 집합족의 (9)에 의해, 단어 $w$가 $K \bigcup \mathcal{A}$의 원소인 것은 정확히 $s \in K$, $A \in \mathcal{A}$, $t \in A$로 $w = st$일 때이고, 이것은 정확히 어떤 $A \in \mathcal{A}$에서 $w \in KA$일 때이다. 둘째 식도 같다. $\mathcal{A} = \{L, M\}$이면 집합족의 (3)에 의해 특별한 경우가 나온다.

**(8)** $K \subseteq L$이면 $s \in K$, $t \in M$인 $st$는 $s \in L$이므로 $LM$의 원소이다. $MK \subseteq ML$도 같다. $K^0 = L^0$이고, $K^n \subseteq L^n$이면 앞의 두 포함 관계에 의해 $K^{n+1} = K^nK \subseteq L^nK \subseteq L^nL = L^{n+1}$이다. 따라서 모든 $n \ge 0$에서 $K^n \subseteq L^n \subseteq L^{\star}$이고 $K^{\star} \subseteq L^{\star}$이다.

**(3)** $L \cap M \subseteq L$이고 $L \cap M \subseteq M$이므로 (8)에 의해 $K(L \cap M)$은 $KL$과 $KM$에 모두 들어 있다. 오른쪽에서 붙이는 경우도 같다. 예에서 $L \cap M = \emptyset$이므로 언어와 언어의 연산의 (6)에 의해 $K(L \cap M) = \emptyset$이다. $KL = \{a, aa\}$이고 $KM = \{\varepsilon, a\}$이므로 교집합은 $\{a\}$이다.

**(4)** $n$에 대한 귀납법으로 보인다. $n = 0$이면 (1)에 의해 $L^m\{\varepsilon\} = L^m$이다. $L^mL^n = L^{m+n}$이면 (1)에 의해 $L^mL^{n+1} = L^m(L^nL) = (L^mL^n)L = L^{m+n}L = L^{m+n+1}$이다.

**(5)** (1)에 의해 $L^1 = \{\varepsilon\}L = L$이다. (2)와 (4)에 의해
$$
\begin{aligned}
LL^{\star} &= \bigcup \{LL^n : n \ge 0\} \\
&= \bigcup \{L^{n+1} : n \ge 0\} = L^{+}
\end{aligned}
$$
이고, $L^nL = L^{n+1}$이므로 $L^{\star}L$도 $L^{+}$이다. 언어와 언어의 연산의 (1)에 의해 $L^{\star} = \{\varepsilon\} \cup L^{+}$이므로 첫 줄도 나온다.

$K = L^{\star}$라 하자. 언어와 언어의 연산의 (4)에 의해 $\varepsilon \in K$이고 $K$의 두 원소를 이어 붙인 것은 $K$의 원소이다. 따라서 $KK \subseteq K$이고, $K = \{\varepsilon\}K \subseteq KK$이므로 $KK = K$이다. 또 $K \subseteq K^{\star}$이고, 같은 (4)의 뒷문장을 $L$ 대신 $K$에 쓰면($K$는 $K$를 포함하고 $\varepsilon$을 가지며 이어 붙이기에 닫혀 있다) $K^{\star} \subseteq K$이다.

**(6)** 모든 $n \ge 0$에서 $(LM)^nL = L(ML)^n$임을 귀납법으로 보인다. $n = 0$이면 (1)에 의해 두 쪽이 $L$이다. $n$에서 성립하면 (1)에 의해
$$
\begin{aligned}
(LM)^{n+1}L &= (LM)^n(LM)L \\
&= \bigl((LM)^nL\bigr)(ML) \\
&= L(ML)^n(ML) \\
&= L(ML)^{n+1}
\end{aligned}
$$
이다. (2)를 써서 모든 $n \ge 0$에 대한 합집합을 만들면 (6)이 나온다.

**(7)** $\varepsilon \in M^{\star}$이므로 $L \subseteq L^{\star} = L^{\star}\{\varepsilon\} \subseteq L^{\star}M^{\star}$이고, $\varepsilon \in L^{\star}$이므로 $M \subseteq L^{\star}M^{\star}$이다. 따라서 $L \cup M \subseteq L^{\star}M^{\star}$이고 (8)에 의해 $(L \cup M)^{\star} \subseteq (L^{\star}M^{\star})^{\star}$이다. 거꾸로 $N = (L \cup M)^{\star}$라 하면 (8)에 의해 $L^{\star} \subseteq N$이고 $M^{\star} \subseteq N$이므로 (8)과 (5)에 의해 $L^{\star}M^{\star} \subseteq NN = N$이다. 다시 (8)과 (5)에 의해 $(L^{\star}M^{\star})^{\star} \subseteq N^{\star} = N$이다.
:::

## 예시와 반례

:::example[밀어 옮기기를 단어로 보기]
$L = \{a\}$, $M = \{b\}$라 합시다. $(LM)^{\star}L$의 단어는 $ab$를 몇 번 되풀이하고 $a$를 붙인 것이고, $L(ML)^{\star}$의 단어는 $a$ 뒤에 $ba$를 몇 번 되풀이한 것입니다. 둘 다
$$
a,\ aba,\ ababa,\ \dots
$$
입니다. $(ab)(ab)a$와 $a(ba)(ba)$는 괄호를 옮긴 것뿐입니다.
:::

:::example[두 글자의 단어를 덩어리로 묶기]
$L = \{a\}$, $M = \{b\}$이면 (7)은 $\{a, b\}^{\star} = (\{a\}^{\star}\{b\}^{\star})^{\star}$입니다. 단어 $abbaab$를 $ab^2$과 $a^2b$로 묶으면 오른쪽의 원소로 보입니다. $a$ 몇 개 뒤에 $b$ 몇 개가 오는 덩어리를 거듭 이어 붙인 것입니다.
:::

:::counterexample[합집합의 별과 별의 합집합]
$\{a, b\}^{\star}$와 $\{a\}^{\star} \cup \{b\}^{\star}$는 다릅니다. $ab$는 앞의 언어의 원소이지만, $\{a\}^{\star}$의 단어에는 $a$만, $\{b\}^{\star}$의 단어에는 $b$만 나오므로 뒤의 언어의 원소가 아닙니다. (8)에서 나오는 것은 $L^{\star} \cup M^{\star} \subseteq (L \cup M)^{\star}$뿐입니다.
:::

:::counterexample[이어 붙이기는 순서를 바꿀 수 없다]
$\{a\}\{b\} = \{ab\}$이고 $\{b\}\{a\} = \{ba\}$입니다. 약분도 되지 않습니다. $K = \{\varepsilon, a\}$, $L = \{\varepsilon, aa\}$, $M = \{\varepsilon, a, aa\}$이면 $KL = KM = \{\varepsilon, a, aa, aaa\}$이지만 $L \ne M$입니다.
:::

## 확인 질문

:::check[ε 이 L 의 원소이면 L⁺ 와 별은 어떤 관계일까요?]
같습니다. 언어와 언어의 연산의 (1)에 의해 $\varepsilon \in L$이면 $\varepsilon \in L^{+}$이므로 $L^{\star} = \{\varepsilon\} \cup L^{+} = L^{+}$입니다. (5)에 의해 이때 $L^{\star} = LL^{\star}$입니다.
:::

:::check[글자 a 에 대해 {a} 의 별을 세 번 이어 붙인 언어는 무엇일까요?]
$\{a\}^{\star}$ 자신입니다. (5)의 $L^{\star}L^{\star} = L^{\star}$를 두 번 쓰면 됩니다. 단어로 보면 $a^i a^j a^k = a^{i+j+k}$이므로 새 단어가 생기지 않습니다.
:::
