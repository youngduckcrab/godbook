---
title: 자유곱의 정규형
title_en: Normal Form in Free Products
aliases: [자유곱의 원소의 꼴, 교대 열, 교대 곱, 자유곱의 중심, 자유곱의 유한 위수 원소, normal form theorem for free products, reduced form in a free product, alternating product]
kind: theorem
field: group-theory
msc: ["20E06"]
level: undergrad
summary: 두 군의 항등원이 아닌 원소를 번갈아 늘어놓은 것을 교대 열이라 하면, 자유곱의 원소마다 그 원소를 곱으로 갖는 교대 열이 정확히 하나 있다. 이것으로 자유곱에서 나가는 준동형이 단사인지 판정한다. 두 군이 모두 자명군이 아니면 자유곱은 중심이 자명한 무한군이고, 위수가 유한한 원소는 두 군 가운데 하나의 원소와 켤레이다.
requires: [set, set-operations, function, injective-surjective-bijective, function-composition, cartesian-product, mathematical-induction, string-of-symbols, group, group-basic-properties, subgroup, subgroup-examples, group-homomorphism, homomorphism-kernel-and-image, power-in-a-group, laws-of-exponents, cyclic-subgroup, order-of-an-element, finite-product-in-a-group, subgroup-generated-by-a-subset, symmetric-group, group-action, number-groups, free-group, normal-closure, ping-pong-lemma, free-product-of-groups]
proof: full
sources:
  - ref: mathlib4-free-groups
    loc: "CoprodI.lean:101–111 (Word), 273–280 (prod), 292–363 (Pair, rcons, rcons_inj), 421–428 (equivPair), 474–492 (summandAction 과 그 뒤), 576–601 (prod_smul, equiv), 611–617 (NeWord)"
    checked: original
    note: "출처의 Word 는 꼬리표 붙은 원소의 목록으로서 1 이 없고 이웃한 두 원소의 꼬리표가 다른 것이며, 이 항목의 교대 열이다. equiv 는 자유곱의 원소와 Word 사이의 전단사로 (1)에 해당한다. 증명의 길도 출처의 것과 같다. Word 를 첫 원소와 나머지의 쌍으로 바꾸어(equivPair) 각 군이 Word 에 작용하게 하고(summandAction), 이것을 자유곱의 작용으로 합친 뒤 빈 목록에 작용시킨다. 출처는 모노이드의 족에 대해 하고, 이 항목은 두 군에 대해 대칭군으로 가는 준동형으로 적는다. 머리의 주석은 참고 문헌으로 van der Waerden 의 1948년 논문을 든다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, 식 (4.1) 다음 문장과 Example 4.2, p. 10; Corollary 4.12 다음의 보기, p. 14"
    checked: original
    note: "출처는 원환면 매듭의 여집합의 기본군을 다루면서, 자명군이 아닌 두 군의 자유곱은 원소가 두 군의 원소를 번갈아 늘어놓은 것이므로 중심이 자명하다고 괄호 안에 적고((4)의 (iii)), 위수가 m 과 n 인 두 순환군의 자유곱에서 위수가 유한한 원소는 두 군 가운데 하나의 원소와 켤레라고 적는다((5)의 특별한 경우). p. 10 은 자유곱에 부분군으로 든 군들이 서로 교환되지 않는다고 적는다((4)의 (i)). Example 4.2 의 표시에서 위수가 2 인 두 생성원의 곱 c 는 무한 순환군을 생성한다. 반례 '위수가 유한한 두 원소의 곱의 위수가 무한한 경우'와 같은 발상이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유곱 $A \amalg B$와 딸린 준동형 $j_A$, $j_B$, 합친 준동형은 [[free-product-of-groups|자유곱]]의 것이다. 기호열, 알파벳, 길이 $\operatorname{len}$, 빈 기호열 $\varepsilon$, $\langle a_1, \dots, a_n \rangle$, 이어 붙이기 $\frown$은 [[string-of-symbols|기호열]]의 것이고, 열의 곱과 빈 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다. 중심 $Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5), 위수는 [[order-of-an-element|원소의 위수]]의 것이다. $A$와 $B$는 군이고 $e_A$, $e_B$는 그 항등원이며, $e$는 $A \amalg B$의 항등원이다.

**교대 열.** 알파벳
$$
\begin{aligned}
L ={} &\{(a, 1) : a \in A,\ a \ne e_A\} \\
&\cup \{(b, 2) : b \in B,\ b \ne e_B\}
\end{aligned}
$$
의 원소의 둘째 성분을 그 원소의 **쪽**이라 한다. $L$ 위의 기호열 $w$ 가운데 $1 \le i \le \operatorname{len}(w) - 1$인 모든 $i$에서 $w(i)$와 $w(i+1)$의 쪽이 다른 것을 $A$와 $B$의 **교대 열**(alternating sequence)이라 한다. $\varepsilon$과 길이가 $1$인 기호열은 교대 열이다.

**교대 곱.** $j : L \to A \amalg B$를 $j(a, 1) = j_A(a)$, $j(b, 2) = j_B(b)$로 정하자. 길이가 $n$인 교대 열 $w$에 대하여
$$
\operatorname{val}(w) = j(w(1)) \cdots j(w(n))
$$
을 $w$의 **교대 곱**이라 한다. $\operatorname{val}(\varepsilon) = e$이다. $G$가 군이고 $f : A \to G$, $g : B \to G$가 준동형이면, $j_A(a)$를 $f(a)$로, $j_B(b)$를 $g(b)$로 바꾼 $G$에서의 곱을 $f$와 $g$에 의한 $w$의 교대 곱이라 한다.

다음이 성립한다.

1. (정규형) 모든 $x \in A \amalg B$에 대하여 $\operatorname{val}(w) = x$인 교대 열 $w$가 정확히 하나 있다. 이 $w$를 $x$의 **정규형**(normal form)이라 하고, $w$의 길이를 $x$의 **정규형의 길이**라 한다. $e$의 정규형은 $\varepsilon$이고, $a \ne e_A$이면 $j_A(a)$의 정규형은 $\langle (a, 1) \rangle$, $b \ne e_B$이면 $j_B(b)$의 정규형은 $\langle (b, 2) \rangle$이다.
2. (항등원의 판정)
   - (i) 길이가 $1$ 이상인 교대 열의 교대 곱은 $e$가 아니다.
   - (ii) $G$가 군이고 $f : A \to G$와 $g : B \to G$가 준동형이면, $f$와 $g$를 합친 준동형 $A \amalg B \to G$가 단사인 것은 정확히 길이가 $1$ 이상인 모든 교대 열에 대하여 $f$와 $g$에 의한 교대 곱이 $G$의 항등원이 아닐 때이다.
3. (정규형의 계산) $w$와 $w'$이 교대 열이라 하자.
   - (i) $w = \varepsilon$이거나, $w' = \varepsilon$이거나, $w$의 끝 기호와 $w'$의 첫 기호의 쪽이 다르면 $w \frown w'$은 교대 열이고 $\operatorname{val}(w)\operatorname{val}(w')$의 정규형이다.
   - (ii) $w = u \frown \langle (a, 1) \rangle$이고 $w' = \langle (a', 1) \rangle \frown u'$이면, $aa' \ne e_A$일 때 $\operatorname{val}(w)\operatorname{val}(w')$의 정규형은 $u \frown \langle (aa', 1) \rangle \frown u'$이고, $aa' = e_A$일 때 $\operatorname{val}(w)\operatorname{val}(w') = \operatorname{val}(u)\operatorname{val}(u')$이다. $B$쪽의 두 기호 $(b, 2)$, $(b', 2)$에 대해서도 같다.
   - (iii) $w$의 길이가 $n$이면 $\operatorname{val}(w)^{-1}$의 정규형은 길이가 $n$이고, 그 $i$번째 기호는 $w(n + 1 - i)$의 첫째 성분을 그 역원으로 바꾼 것이다.
4. (둘 다 자명군이 아닌 경우) $A \ne \{e_A\}$이고 $B \ne \{e_B\}$라 하자.
   - (i) $a \ne e_A$이고 $b \ne e_B$이면 $j_A(a)j_B(b)$의 위수는 무한하고 $j_A(a)j_B(b) \ne j_B(b)j_A(a)$이다. 더 일반적으로, 첫 기호와 끝 기호의 쪽이 다르고 길이가 $2$ 이상인 교대 열의 교대 곱은 위수가 무한하다.
   - (ii) $A \amalg B$는 무한군이고 아벨군이 아니다.
   - (iii) $Z(A \amalg B) = \{e\}$이다.
5. (위수가 유한한 원소) $x \in A \amalg B$의 위수가 유한하면, $x = gcg^{-1}$인 $g \in A \amalg B$와 $c \in j_A(A) \cup j_B(B)$가 있다. 따라서 $A$와 $B$에서 항등원이 아닌 원소의 위수가 모두 무한하면 $A \amalg B$에서도 그렇다.
:::

:::english
The free product $A \amalg B$, the attached homomorphisms $j_A$, $j_B$ and combined homomorphisms are those of the free product of two groups. Strings, alphabets, the length $\operatorname{len}$, the empty string $\varepsilon$, $\langle a_1, \dots, a_n \rangle$ and concatenation $\frown$ are those of strings of symbols; products of sequences and the empty product are those of finite products in a group. $Z(G)$ is the center. $A$ and $B$ are groups with identity elements $e_A$, $e_B$, and $e$ is the identity element of $A \amalg B$.

**Alternating sequences.** For an element of the alphabet
$$
\begin{aligned}
L ={} &\{(a, 1) : a \in A,\ a \ne e_A\} \\
&\cup \{(b, 2) : b \in B,\ b \ne e_B\}
\end{aligned}
$$
its second component is called its **side**. A string $w$ over $L$ such that $w(i)$ and $w(i+1)$ have different sides for every $i$ with $1 \le i \le \operatorname{len}(w) - 1$ is called an **alternating sequence** of $A$ and $B$. $\varepsilon$ and the strings of length $1$ are alternating sequences.

**Alternating products.** Define $j : L \to A \amalg B$ by $j(a, 1) = j_A(a)$ and $j(b, 2) = j_B(b)$. For an alternating sequence $w$ of length $n$, $\operatorname{val}(w) = j(w(1)) \cdots j(w(n))$ is called the **alternating product** of $w$; $\operatorname{val}(\varepsilon) = e$. If $G$ is a group and $f : A \to G$, $g : B \to G$ are homomorphisms, the product in $G$ obtained by replacing $j_A(a)$ by $f(a)$ and $j_B(b)$ by $g(b)$ is called the alternating product of $w$ by $f$ and $g$.

The following hold.

(1) (Normal form) For every $x \in A \amalg B$ there is exactly one alternating sequence $w$ with $\operatorname{val}(w) = x$. This $w$ is called the **normal form** of $x$, and the length of $w$ is called the length of the normal form of $x$. The normal form of $e$ is $\varepsilon$; if $a \ne e_A$, that of $j_A(a)$ is $\langle (a, 1) \rangle$; if $b \ne e_B$, that of $j_B(b)$ is $\langle (b, 2) \rangle$.

(2) (Criterion for the identity) (i) The alternating product of an alternating sequence of length at least $1$ is not $e$. (ii) If $G$ is a group and $f : A \to G$, $g : B \to G$ are homomorphisms, the homomorphism $A \amalg B \to G$ combining $f$ and $g$ is injective exactly when, for every alternating sequence of length at least $1$, the alternating product by $f$ and $g$ is not the identity element of $G$.

(3) (Computing normal forms) Let $w$ and $w'$ be alternating sequences. (i) If $w = \varepsilon$, or $w' = \varepsilon$, or the last symbol of $w$ and the first symbol of $w'$ have different sides, then $w \frown w'$ is an alternating sequence and is the normal form of $\operatorname{val}(w)\operatorname{val}(w')$. (ii) If $w = u \frown \langle (a, 1) \rangle$ and $w' = \langle (a', 1) \rangle \frown u'$, then the normal form of $\operatorname{val}(w)\operatorname{val}(w')$ is $u \frown \langle (aa', 1) \rangle \frown u'$ when $aa' \ne e_A$, and $\operatorname{val}(w)\operatorname{val}(w') = \operatorname{val}(u)\operatorname{val}(u')$ when $aa' = e_A$. The same holds for two symbols $(b, 2)$, $(b', 2)$ on the side of $B$. (iii) If $w$ has length $n$, the normal form of $\operatorname{val}(w)^{-1}$ has length $n$, and its $i$-th symbol is $w(n + 1 - i)$ with its first component replaced by the inverse.

(4) (Both groups nontrivial) Let $A \ne \{e_A\}$ and $B \ne \{e_B\}$. (i) If $a \ne e_A$ and $b \ne e_B$, then $j_A(a)j_B(b)$ has infinite order and $j_A(a)j_B(b) \ne j_B(b)j_A(a)$. More generally, the alternating product of an alternating sequence of length at least $2$ whose first and last symbols have different sides has infinite order. (ii) $A \amalg B$ is an infinite group and is not abelian. (iii) $Z(A \amalg B) = \{e\}$.

(5) (Elements of finite order) If $x \in A \amalg B$ has finite order, there are $g \in A \amalg B$ and $c \in j_A(A) \cup j_B(B)$ with $x = gcg^{-1}$. Hence if all elements of $A$ and $B$ other than the identity elements have infinite order, the same holds in $A \amalg B$.
:::

## 직관

자유곱의 원소는 $A$의 원소와 $B$의 원소를 여러 개 곱한 것입니다. 이웃한 두 원소가 같은 쪽에서 왔으면 그 군의 곱셈표로 하나로 합치고, 합친 결과가 항등원이면 지웁니다. 더 할 일이 없을 때 남는 것은 두 쪽이 번갈아 나오고 항등원이 없는 열입니다. 이것이 교대 열이고, 어떤 원소든 이렇게 고칠 수 있다는 것은 어렵지 않습니다.

어려운 쪽은 끝에 남는 열이 하나뿐이라는 것입니다. 자유곱은 몫군이라서, 서로 달라 보이는 두 교대 열이 관계를 길게 돌아 같은 원소가 되지 않는다는 보장이 따로 필요합니다. 증명은 열을 줄이는 차례를 하나하나 따지지 않습니다. 그 대신 교대 열 전체의 집합을 무대로 삼아 $A$와 $B$를 그 위에서 움직이게 합니다. $A$의 원소는 열의 맨 앞에 와서, 앞이 $A$쪽이면 그것과 합치고 아니면 새로 붙습니다. 자유곱의 원소 $x$도 이 무대를 움직이고, 빈 열을 $x$의 정규형으로 옮깁니다. 같은 $x$가 빈 열을 두 곳으로 옮길 수는 없으므로 정규형은 하나입니다.

정규형이 하나라는 것을 알고 나면 두 원소가 같은지는 열을 견주어 알 수 있습니다. (2)는 이것을 준동형에 쓰는 꼴입니다. 어떤 군 $G$ 안의 두 부분군이 자유곱을 이루는지 알고 싶으면, 번갈아 곱한 것이 항등원이 되는 일이 있는지만 보면 됩니다. [[ping-pong-lemma|핑퐁 보조정리]]에서 이름을 붙인 교대 곱도 같은 모양입니다. $a$와 $b$의 위수가 무한할 때 $A = \langle a \rangle$, $B = \langle b \rangle$로 두고 $f$와 $g$를 포함 함수로 두면, 거기에 적은 곱은 $f$와 $g$에 의한 교대 곱 가운데 $A$쪽에서 시작하고 끝나는 것입니다.

(4)와 (5)는 자유곱의 원소를 두 종류로 봅니다. 양 끝의 쪽이 다르면 자기 자신과 이어 붙여도 줄어들 곳이 없어 거듭제곱이 계속 길어집니다. 양 끝의 쪽이 같으면 켤레를 취해 끝의 기호를 앞으로 옮겨 합칠 수 있고, 열이 짧아집니다. 이것을 되풀이하면 양 끝의 쪽이 다른 열이나 기호가 많아야 하나인 열에 이릅니다.

## 증명

:::idea
교대 열 전체의 집합 위의 대칭군으로 $A$와 $B$에서 각각 준동형을 만들고 자유곱의 보편 성질로 합친다. 자유곱의 원소를 빈 기호열에 작용시키면 정규형이 나온다.
:::

:::hint
교대 열 $w$를 "맨 앞에서 뗀 $A$의 원소"와 "앞이 $A$쪽이 아닌 나머지 열"의 쌍으로 보자. $w$의 앞이 $A$쪽이 아니면 뗀 원소는 무엇이라고 하면 좋을까?
:::

:::hint
그 쌍에서 $A$의 원소는 첫째 성분에 왼쪽에서 곱해지는 것으로만 작용한다. 이것이 [[group-action|군의 작용]]의 조건을 만족하는지는 $A$의 결합법칙이다.
:::

:::hint
(5)에서는 정규형의 길이에 대한 귀납법을 쓰자. 양 끝의 쪽이 같은 열을 끝 기호로 켤레하면 길이가 어떻게 되는가?
:::

:::proof
"기호열의 ($n$)"은 [[string-of-symbols|기호열]], "자유곱의 ($n$)"은 [[free-product-of-groups|자유곱]], "유한 곱의 ($n$)"은 [[finite-product-in-a-group|군의 유한 곱]]의 번호이다. 교대 열 전체의 집합을 $\mathcal{W}$라 하자. 교대 열의 앞부분과 뒷부분, 곧 $w = u \frown v$인 $u$와 $v$는 교대 열이다. 교대 열 $u$, $v$에 대하여 $u \frown v$가 교대 열인 것은 정확히 $u = \varepsilon$이거나 $v = \varepsilon$이거나 $u$의 끝 기호와 $v$의 첫 기호의 쪽이 다를 때이다. 유한 곱의 (3)에 의해 $u \frown v \in \mathcal{W}$이면
$$
\operatorname{val}(u \frown v) = \operatorname{val}(u)\operatorname{val}(v)
$$
이다. 이것을 (★)라 부르자.

**(1)의 존재.** $x \in A \amalg B$라 하자. 자유곱의 (1)에 의해 $x = c_1 \cdots c_m$이고 모든 $c_i$가 $j_A(A) \cup j_B(B)$에 속하는 열이 있다. $m$에 대한 [[mathematical-induction|귀납법]]으로 $x$가 교대 곱임을 보인다. $m = 0$이면 $x = e = \operatorname{val}(\varepsilon)$이다. $m \ge 1$이면 귀납 가정에 의해 $c_2 \cdots c_m = \operatorname{val}(w)$인 $w \in \mathcal{W}$가 있고 $x = c_1 \operatorname{val}(w)$이다(유한 곱의 (4)). $c_1 = j_A(a)$라 하자. $c_1 \in j_B(B)$인 경우는 $A$와 $B$의 역할을 바꾸면 된다. $a = e_A$이면 $x = \operatorname{val}(w)$이다. $a \ne e_A$라 하자. $w = \varepsilon$이거나 $w$의 첫 기호의 쪽이 $2$이면 (★)에 의해 $x = \operatorname{val}(\langle (a, 1) \rangle \frown w)$이다. $w = \langle (a', 1) \rangle \frown u$이면 $u$는 $\varepsilon$이거나 첫 기호의 쪽이 $2$이고
$$
\begin{aligned}
x &= j_A(a)j_A(a')\operatorname{val}(u) \\
&= j_A(aa')\operatorname{val}(u)
\end{aligned}
$$
이다. $aa' = e_A$이면 $x = \operatorname{val}(u)$이고, $aa' \ne e_A$이면 (★)에 의해 $x = \operatorname{val}(\langle (aa', 1) \rangle \frown u)$이다.

**(1)의 유일성.** *1단계. $A$가 $\mathcal{W}$에 작용한다.* $\mathcal{W}_A$를 $\varepsilon$과 첫 기호의 쪽이 $2$인 교대 열 전체의 집합이라 하고, 함수 $P_A : A \times \mathcal{W}_A \to \mathcal{W}$를
$$
P_A(a, u) =
\begin{cases}
u & a = e_A, \\
\langle (a, 1) \rangle \frown u & a \ne e_A
\end{cases}
$$
로 정하자. $P_A$는 전단사이다. $w \in \mathcal{W}_A$라 하자. $a \ne e_A$이면 $P_A(a, u)$의 첫 기호의 쪽은 $1$이므로, $P_A(a, u) = w$인 쌍은 $(e_A, w)$뿐이다. $w \notin \mathcal{W}_A$라 하자. 그러면 $w$의 첫 기호는 쪽이 $1$이고, 기호열의 (4)의 (ii)에 의해 $w = \langle (a, 1) \rangle \frown u$인 $a \ne e_A$와 $u$가 정확히 하나씩 있다. $w$가 교대 열이므로 $u \in \mathcal{W}_A$이다. $P_A(e_A, u') = u' \in \mathcal{W}_A$는 $w$가 아니므로, $P_A(a, u) = w$인 쌍은 정확히 하나이다.

$a \in A$에 대하여 $A \times \mathcal{W}_A$의 함수 $(a', u) \to (aa', u)$를 $M_a$라 하고 $\theta_A(a) = P_A \circ M_a \circ P_A^{-1} : \mathcal{W} \to \mathcal{W}$라 하자. $A$의 결합법칙에 의해 $M_a \circ M_{a_1} = M_{aa_1}$이고 $M_{e_A}$는 항등함수이므로 $\theta_A(a) \circ \theta_A(a_1) = \theta_A(aa_1)$이고 $\theta_A(e_A)$는 항등함수이다. 따라서 $\theta_A(a)$는 $\theta_A(a^{-1})$을 역함수로 갖는 전단사이고, $\theta_A$는 $A$에서 [[symmetric-group|대칭군]] $S_{\mathcal{W}}$로 가는 준동형이다. $B$에 대해서도 $\mathcal{W}_B$를 $\varepsilon$과 첫 기호의 쪽이 $1$인 교대 열 전체의 집합으로 두고 같은 방법으로 준동형 $\theta_B : B \to S_{\mathcal{W}}$를 만든다. 다음을 뒤에 쓴다. $a \ne e_A$이고 $u \in \mathcal{W}_A$이면
$$
\begin{aligned}
\theta_A(a)(u) &= P_A(M_a(e_A, u)) \\
&= P_A(a, u) \\
&= \langle (a, 1) \rangle \frown u
\end{aligned}
$$
이고, $b \ne e_B$이고 $u \in \mathcal{W}_B$이면 $\theta_B(b)(u) = \langle (b, 2) \rangle \frown u$이다.

*2단계. 합쳐서 빈 기호열에 작용시킨다.* $\theta : A \amalg B \to S_{\mathcal{W}}$를 $\theta_A$와 $\theta_B$를 합친 준동형이라 하자(자유곱의 (2)). 모든 $w \in \mathcal{W}$에 대하여
$$
\theta(\operatorname{val}(w))(\varepsilon) = w
$$
임을 $w$의 길이에 대한 귀납법으로 보인다. $w = \varepsilon$이면 $\theta(e)$는 항등함수이다. $w = \langle (a, 1) \rangle \frown u$이면 $u \in \mathcal{W}_A$이고 (★)에 의해 $\operatorname{val}(w) = j_A(a)\operatorname{val}(u)$이므로, 귀납 가정과 1단계에 의해
$$
\begin{aligned}
\theta(\operatorname{val}(w))(\varepsilon) &= \theta_A(a)\bigl(\theta(\operatorname{val}(u))(\varepsilon)\bigr) \\
&= \theta_A(a)(u) \\
&= w
\end{aligned}
$$
이다. 첫 기호의 쪽이 $2$인 경우는 $\theta_B$로 같다.

$\operatorname{val}(w) = \operatorname{val}(w')$이면 이 식에 의해 $w = w'$이다. $\varepsilon$과 길이가 $1$인 기호열은 교대 열이므로 나머지 문장은 $\operatorname{val}$의 정의이다.

**(2)** (i) 길이가 $1$ 이상인 교대 열은 $e$의 정규형 $\varepsilon$과 다르므로 (1)에 의해 교대 곱이 $e$가 아니다. (ii) $h$를 합친 준동형이라 하면 유한 곱의 (7)에 의해 $f$와 $g$에 의한 $w$의 교대 곱은 $h(\operatorname{val}(w))$이다. (1)에 의해 $e$가 아닌 원소는 정확히 길이가 $1$ 이상인 교대 열의 교대 곱이므로, 오른쪽 조건은 $\operatorname{Ker} h = \{e\}$라는 것이고 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $h$가 단사라는 것과 같다.

**(3)** (i) $w \frown w'$이 교대 열이므로 (★)와 (1)에서 나온다. (ii) (★)에 의해
$$
\begin{aligned}
&\operatorname{val}(w)\operatorname{val}(w') \\
&\quad = \operatorname{val}(u)\,j_A(a)j_A(a')\operatorname{val}(u') \\
&\quad = \operatorname{val}(u)\,j_A(aa')\operatorname{val}(u')
\end{aligned}
$$
이다. $aa' = e_A$이면 $\operatorname{val}(u)\operatorname{val}(u')$이다. $aa' \ne e_A$라 하자. $w$와 $w'$이 교대 열이므로 $u$의 끝 기호와 $u'$의 첫 기호는, 있으면 쪽이 $2$이다. 그래서 $u \frown \langle (aa', 1) \rangle \frown u'$은 교대 열이고 (★)에 의해 그 교대 곱이 위의 값이다. (iii) 유한 곱의 (5)에 의해 $\operatorname{val}(w)^{-1}$은 진술의 기호열의 값을 차례로 곱한 것이고, 항등원이 아닌 원소의 역원은 항등원이 아니며 이웃한 두 기호의 쪽은 여전히 다르므로 그 기호열은 교대 열이다.

**(4)** (i) $w$를 첫 기호와 끝 기호의 쪽이 다르고 길이가 $n \ge 2$인 교대 열이라 하자. 자연수 $k$에 대한 귀납법으로, $\operatorname{val}(w)^k$의 정규형이 길이 $kn$이고 끝 기호가 $w$의 끝 기호와 같음을 보인다. $k = 1$이면 분명하다. $k$에서 성립하면 그 정규형의 끝 기호와 $w$의 첫 기호의 쪽이 다르므로, (3)의 (i)에 의해 $\operatorname{val}(w)^{k+1} = \operatorname{val}(w)^k\operatorname{val}(w)$의 정규형은 둘을 이어 붙인 것이다. $kn \ge 1$이므로 (2)의 (i)에 의해 $\operatorname{val}(w)^k \ne e$이고, $\operatorname{val}(w)$의 위수는 무한하다. $w = \langle (a, 1), (b, 2) \rangle$로 두면 첫 문장의 위수에 관한 부분이 나온다. $j_A(a)j_B(b)$와 $j_B(b)j_A(a)$의 정규형 $\langle (a, 1), (b, 2) \rangle$와 $\langle (b, 2), (a, 1) \rangle$은 다르므로 두 원소는 다르다.

(ii) 가정에 의해 (i)의 $a$와 $b$가 있다. 위수가 무한한 원소가 있으므로 원소의 위수의 (6)에 의해 무한군이고, 교환되지 않는 두 원소가 있으므로 아벨군이 아니다.

(iii) $x \ne e$라 하고 $x$의 정규형 $w$의 길이를 $n \ge 1$이라 하자. $w$의 첫 기호의 쪽이 $1$이라 하자. 쪽이 $2$인 경우는 $A$와 $B$를 바꾸면 된다. $b \ne e_B$인 $b \in B$를 하나 잡고 $y = j_B(b)$라 하자. (3)의 (i)에 의해 $yx$의 정규형은 $\langle (b, 2) \rangle \frown w$이고 길이가 $n + 1$이다. $w$의 끝 기호의 쪽이 $1$이면 $xy$의 정규형은 $w \frown \langle (b, 2) \rangle$이고 그 첫 기호의 쪽은 $1$이므로 $xy \ne yx$이다. $w$의 끝 기호의 쪽이 $2$이면 $w = u \frown \langle (b', 2) \rangle$이고, (3)의 (ii)에 의해 $xy$의 정규형은 $b'b \ne e_B$일 때 길이가 $n$이고 $b'b = e_B$일 때 $u$이므로 길이가 $n - 1$이다. 어느 쪽이든 길이가 $n + 1$이 아니므로 $xy \ne yx$이다. 따라서 $x \notin Z(A \amalg B)$이다.

**(5)** $x$의 정규형 $w$의 길이 $n$에 대한 강한 귀납법으로 보인다. $n = 0$이면 $x = e = j_A(e_A)$이고 $n = 1$이면 $x \in j_A(A) \cup j_B(B)$이므로, $g = e$, $c = x$로 두면 된다.

$n \ge 2$라 하자. $w$의 첫 기호와 끝 기호의 쪽이 다르면 (4)의 (i)의 증명에 의해 $x$의 위수가 무한하므로 가정에 어긋난다(그 논법은 $w$만을 쓰고, 두 쪽의 기호가 모두 있으므로 $A$와 $B$는 둘 다 자명군이 아니다). 따라서 두 기호의 쪽은 같다. 쪽이 $1$이라 하자. 이웃한 기호의 쪽이 다르므로 $n \ge 3$이고 $w = \langle (a, 1) \rangle \frown u \frown \langle (a', 1) \rangle$이며, $u$는 길이가 $n - 2 \ge 1$이고 양 끝 기호의 쪽이 $2$인 교대 열이다. $z = j_A(a)$라 하면
$$
\begin{aligned}
z^{-1}xz &= \operatorname{val}(u)\,j_A(a')j_A(a) \\
&= \operatorname{val}(u)\,j_A(a'a)
\end{aligned}
$$
이다. $a'a = e_A$이면 이 원소의 정규형은 $u$이고, $a'a \ne e_A$이면 (3)의 (i)에 의해 $u \frown \langle (a'a, 1) \rangle$이다. 어느 쪽이든 길이가 $n$보다 작다. 모든 자연수 $k$에서 $(z^{-1}xz)^k = z^{-1}x^kz$이므로 $z^{-1}xz$의 위수도 유한하다. 귀납 가정에 의해 $z^{-1}xz = g_1cg_1^{-1}$인 $g_1$과 $c \in j_A(A) \cup j_B(B)$가 있고, $x = (zg_1)c(zg_1)^{-1}$이다. 쪽이 $2$인 경우도 같다.

$A$와 $B$에서 항등원이 아닌 원소의 위수가 모두 무한하다고 하고, $x \in A \amalg B$의 위수가 유한하다고 하자. $x = gcg^{-1}$로 쓰면 $c = g^{-1}xg$의 위수도 유한하다. $c = j_A(a)$이면 $j_A$가 단사이므로 $a$의 위수가 유한하고 $a = e_A$이다. $c = j_B(b)$인 경우도 같다. 따라서 $c = e$이고 $x = e$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_4 \amalg \mathbb{Z}_3$에서 정규형 구하기]
$x = j_A([1])$, $y = j_B([1])$로 두면 $x^4 = e$, $y^3 = e$입니다. $g = x^3\,y\,x$와 $h = x^3\,y^2\,x^2$의 곱을 구합시다. 맞닿은 곳에서 $x\,x^3 = x^4 = e$이므로 두 기호가 지워지고, 그다음에 맞닿은 $y\,y^2 = y^3 = e$도 지워집니다. 남은 것은 $x^3\,x^2 = x^5 = x$이고 정규형은 $\langle ([1], 1) \rangle$입니다. 길이가 $3$인 두 원소의 곱인데 정규형의 길이는 $1$입니다. (3)의 (ii)를 세 번 쓴 계산입니다.
:::

:::example[켤레로 줄여서 위수 구하기]
같은 군에서 $z = x\,y\,x^2\,y^2\,x^3$의 위수를 구합시다. 양 끝이 둘 다 $A$쪽이므로 켤레를 취하면 $x^{-1}zx = y\,x^2\,y^2\,x^4 = y\,x^2\,y^2$이고, 다시 양 끝이 $B$쪽이므로 $y^{-1}(y\,x^2\,y^2)y = x^2\,y^3 = x^2$입니다. 따라서 $z = (xy)\,x^2\,(xy)^{-1}$이고 위수는 $x^2$과 같은 $2$입니다. 한편 $x\,y\,x^2\,y^2$은 양 끝의 쪽이 달라서 (4)의 (i)에 의해 위수가 무한합니다.
:::

:::counterexample[곱이 같은 두 기호열]
$a \in A$이고 $a \ne e_A$이면 $L$ 위의 두 기호열 $\varepsilon$과 $\langle (a, 1), (a^{-1}, 1) \rangle$의 값을 차례로 곱한 것은 둘 다 $e$입니다. 둘째 열은 이웃한 두 기호의 쪽이 같아서 교대 열이 아닙니다. 항등원을 기호로 허락해도 마찬가지입니다. $(e_A, 1)$을 끼워 넣으면 곱은 그대로인데 열은 길어집니다. (1)의 유일성에는 두 조건이 모두 필요합니다.
:::

:::counterexample[위수가 유한한 두 원소의 곱의 위수가 무한한 경우]
$\mathbb{Z}_2 \amalg \mathbb{Z}_2$에서 $j_1([1])$과 $j_2([1])$의 위수는 둘 다 $2$이지만 (4)의 (i)에 의해 그 곱의 위수는 무한합니다. (5)는 위수가 유한한 원소 하나하나가 $j_1(\mathbb{Z}_2)$나 $j_2(\mathbb{Z}_2)$의 원소와 켤레라는 말이고, 그런 원소들의 곱까지 그렇다는 말은 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2 \amalg \mathbb{Z}_2$에서 정규형의 길이가 $n$인 원소는 몇 개인가?]
$L$의 원소는 $([1], 1)$과 $([1], 2)$ 둘뿐입니다. $n \ge 1$이면 첫 기호를 정하는 순간 나머지는 번갈아 나오므로 교대 열이 하나로 정해집니다. 따라서 길이가 $n$인 교대 열은 $2$개이고, (1)에 의해 원소도 $2$개입니다. $n = 0$이면 $e$ 하나입니다. 두 군이 같은 군 $\mathbb{Z}_2$이지만 쪽이 다르므로 두 기호는 다른 기호입니다.
:::

:::check[$B$가 자명군이면 교대 열은 어떤 것들이고, (4)의 결론 가운데 무엇이 달라지는가?]
$L$의 원소는 모두 $A$쪽이므로 교대 열은 $\varepsilon$과 길이가 $1$인 열뿐입니다. 정규형은 $A$의 원소 하나를 적은 것과 같고, $A \amalg B$는 $j_A$에 의해 $A$와 동형입니다. 그래서 $A = \mathbb{Z}_2$이면 자유곱은 원소가 둘인 아벨군이고 중심은 군 전체입니다. 두 군이 모두 자명군이 아니라는 가정을 빼면 (4)의 (ii)와 (iii)은 이 예에서 깨집니다.
:::
