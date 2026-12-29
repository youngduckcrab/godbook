---
title: 언어가 정하는 동치관계
title_en: The Equivalence Relation of a Language
aliases: [네로드 동치관계, 언어에 관한 동치, 뒤에 붙여 구별하기, Nerode equivalence, equivalence with respect to a language, distinguishing extension]
kind: definition
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 두 단어 뒤에 어떤 단어를 똑같이 이어 붙여도 언어에 드는지가 늘 같으면 두 단어를 그 언어에 관하여 동치라 한다. 이것은 두 단어에 의한 왼쪽 몫이 같다는 것이다. 이 관계가 뒤에 이어 붙이기와 맞는 동치관계이고, 동치류가 왼쪽 몫과 하나씩 짝지어지며, 오토마톤을 같은 상태로 보내는 두 단어는 동치임을 보인다.
requires: [left-quotient-of-a-language, deterministic-finite-automaton, formal-language, string-of-symbols, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, injective-surjective-bijective]
sources:
  - ref: moore-automata-languages-grammars
    loc: "3절, p.7, Definition 3; p.8, Proposition 3, Exercise 13; 4절, p.10 (L_{a=b} 의 aⁱ)"
    checked: original
    note: "출처는 이 관계를 ∼ 에 아래첨자 L 을 붙여 쓴다. (4)는 Proposition 3, (1)의 둘째 문장은 글자 하나일 때 Exercise 13 이다. 예시 '모두 다른 동치류에 드는 단어들'은 p.10 의 논증과 같은 발상이다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "1.6절, p.14, Definition 16–17; p.15, Theorem 15, Corollary 4; 2.3절, p.23, Example 4; 4.3절, p.35, Corollary 7"
    checked: original
    note: "기호 ≡ 에 아래첨자 L 을 붙인 것과, 왼쪽 몫이 같다는 것으로 고쳐 쓴 정의는 출처와 같다. '구별한다'는 Definition 16 의 distinguishing extension 을 옮긴 것이다. (3)은 Corollary 4, (4)는 Corollary 7 에 해당한다. 예시 '모두 다른 동치류에 드는 단어들'의 언어를 Example 4 도 다룬다."
  - ref: coq-reglang
    loc: "myhill_nerode.v:125 (nerode), 132 (mg_right_congruent)"
    checked: original
    note: "정의의 둘째 꼴과 (1)의 둘째 문장(글자 하나일 때)에 해당한다."
  - ref: afp-formal-languages
    loc: "Myhill_1.thy:19 (str_eq), 29 (str_eq_conv_Derivs), 38 (lang_is_union_of_finals)"
    checked: original
    note: "정의의 두 꼴이 같다는 것이 str_eq_conv_Derivs, (2)의 둘째 문장이 lang_is_union_of_finals 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 끝의 경우와 무작위 오토마톤에서 진술을 다시 셈하고, 출처가 적지 않은 것에 관한 문장을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이고, $u^{-1}L$은 [[left-quotient-of-a-language|왼쪽 몫 언어]]의 것이다. [[equivalence-relation|동치관계]]와 [[equivalence-class|동치류]], 몫집합 $A/{\sim}$은 각 항목과 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이다. $\Sigma$가 알파벳이고 $L$이 $\Sigma$ 위의 언어라 하자.

단어 $u, v \in \Sigma^*$가 **$L$에 관하여 동치**(equivalent with respect to $L$)라는 것은 정확히 $u^{-1}L = v^{-1}L$일 때이고, 이것을 $u \equiv_L v$로 쓴다. 왼쪽 몫의 정의에 의해 $u \equiv_L v$인 것은 정확히 모든 $z \in \Sigma^*$에서 $uz \in L$과 $vz \in L$이 함께 성립하거나 함께 성립하지 않을 때이다. $uz$와 $vz$ 가운데 정확히 하나가 $L$의 원소이면 단어 $z$가 $u$와 $v$를 $L$에 관하여 **구별한다**(distinguish)고 한다. 곧 $u \equiv_L v$가 아닌 것은 정확히 $u$와 $v$를 구별하는 단어가 있을 때이다.

$L$의 왼쪽 몫 전체의 집합을
$$
\mathcal{Q}_L = \{u^{-1}L : u \in \Sigma^*\}
$$
로 쓴다. 다음이 성립한다. 아래에서 $u, v, z \in \Sigma^*$이다.

1. (뒤에 이어 붙이기) $\equiv_L$은 $\Sigma^*$ 위의 동치관계이다. $u \equiv_L v$이면 $uz \equiv_L vz$이다.
2. (언어는 동치류의 합집합) $u \equiv_L v$이고 $u \in L$이면 $v \in L$이다. 따라서 $L$은 $L$의 단어의 동치류들의 합집합이다.
3. (동치류와 왼쪽 몫) $u$의 동치류에 $u^{-1}L$을 대응시키는 함수 $\Sigma^*/{\equiv_L} \to \mathcal{Q}_L$이 있고, 이 함수는 전단사이다.
4. (오토마톤의 상태) $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$가 $L$을 받아들이는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]이고 $\hat{\delta}(q_0, u) = \hat{\delta}(q_0, v)$이면 $u \equiv_L v$이다.
:::

:::english
Words and languages are as in "languages and operations on languages", and $u^{-1}L$ is as in "left quotient of a language". Equivalence relations, equivalence classes and the quotient set $A/{\sim}$ are as in the items of those names. Let $\Sigma$ be an alphabet and $L$ a language over $\Sigma$.

Words $u, v \in \Sigma^*$ are **equivalent with respect to $L$**, written $u \equiv_L v$, exactly when $u^{-1}L = v^{-1}L$. By the definition of the left quotient, $u \equiv_L v$ exactly when, for every $z \in \Sigma^*$, either both or neither of $uz \in L$ and $vz \in L$ hold. If exactly one of $uz$ and $vz$ is in $L$, the word $z$ is said to **distinguish** $u$ and $v$ with respect to $L$. Thus $u \equiv_L v$ fails exactly when some word distinguishes $u$ and $v$.

Write
$$
\mathcal{Q}_L = \{u^{-1}L : u \in \Sigma^*\}
$$
for the set of all left quotients of $L$. The following hold for $u, v, z \in \Sigma^*$.

1. (Appending on the right) $\equiv_L$ is an equivalence relation on $\Sigma^*$. If $u \equiv_L v$ then $uz \equiv_L vz$.
2. (The language is a union of classes) If $u \equiv_L v$ and $u \in L$ then $v \in L$. Hence $L$ is the union of the equivalence classes of the words of $L$.
3. (Classes and left quotients) There is a function $\Sigma^*/{\equiv_L} \to \mathcal{Q}_L$ sending the class of $u$ to $u^{-1}L$, and it is a bijection.
4. (States of an automaton) If $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ is a deterministic finite automaton accepting $L$ and $\hat{\delta}(q_0, u) = \hat{\delta}(q_0, v)$, then $u \equiv_L v$.
:::

## 직관

단어를 반쯤 읽고 멈추었다고 합시다. 앞으로 무엇이 올지 모르지만, 무엇이 오든 바르게 답하려면 지금까지 읽은 것에 대해 무엇을 기억해야 할까요? 읽은 단어 전부는 아닙니다. 뒤에 무엇을 붙여도 답이 같은 두 단어라면 어느 쪽을 읽었는지 잊어도 됩니다. $u \equiv_L v$는 바로 "$u$와 $v$ 가운데 어느 것을 읽었는지 잊어도 된다"는 뜻입니다.

거꾸로 어떤 $z$가 $u$와 $v$를 구별하면, $u$를 읽은 뒤와 $v$를 읽은 뒤에 같은 상태에 있어서는 안 됩니다. 같은 상태에서 $z$를 마저 읽으면 같은 답을 하게 되기 때문입니다. (4)가 이것을 말합니다. 그래서 동치류의 수는 기억해야 하는 것의 가짓수입니다. 이 정의에는 오토마톤이 나오지 않습니다. 언어만 보고 정한 것입니다.

동치인 두 단어가 둘 다 $L$에 들 필요는 없습니다. $z = \varepsilon$을 넣으면 둘 다 들거나 둘 다 들지 않는다는 것만 나옵니다.

## 성질의 증명

:::proof
**(1)** $u \equiv_L v$는 집합 $u^{-1}L$과 $v^{-1}L$이 같다는 것이므로 반사성, 대칭성, 추이성은 집합의 같음의 것이다. $u \equiv_L v$이면 왼쪽 몫 언어의 (1)에 의해 $(uz)^{-1}L = z^{-1}(u^{-1}L) = z^{-1}(v^{-1}L) = (vz)^{-1}L$이다.

**(2)** 정의의 둘째 꼴에 $z = \varepsilon$을 넣으면 $u \in L$과 $v \in L$은 함께 성립하거나 함께 성립하지 않는다. 따라서 $u \in L$의 동치류는 $L$의 부분집합이고, $L$의 단어는 모두 자기 동치류에 든다.

**(3)** $u$와 $v$의 동치류가 같은 것은 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 정확히 $u \equiv_L v$일 때, 곧 $u^{-1}L = v^{-1}L$일 때이다. 그러므로 대응은 함수이고([[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)) [[injective-surjective-bijective|단사]]이다. $\mathcal{Q}_L$의 원소는 모두 $u^{-1}L$ 꼴이므로 전사이다.

**(4)** 왼쪽 몫 언어의 (5)에 의해 $u^{-1}L$은 $\mathcal{A}$의 처음 상태를 $\hat{\delta}(q_0, u)$로 바꾼 오토마톤의 언어이다. $\hat{\delta}(q_0, u) = \hat{\delta}(q_0, v)$이면 두 오토마톤이 같으므로 $u^{-1}L = v^{-1}L$이다.
:::

## 예시와 반례

:::example[ab 로 끝나는 단어]
$\Sigma = \{a, b\}$이고 $L$이 $ab$로 끝나는 단어 전체라 합시다. $u$ 뒤에 $z$를 붙인 $uz$가 $L$에 드는지는 $u$의 끝부분만 보고 정해집니다. 동치류는 셋이고, 두 단어를 구별하는 단어를 함께 적으면 다음과 같습니다.

| 동치류 | 그 안의 단어 | $\varepsilon$을 붙이면 | $b$를 붙이면 |
|---|---|---|---|
| $\varepsilon$의 류 | $\varepsilon, b, bb, abb$ | 밖 | 밖 |
| $a$의 류 | $a, ba, aba$ | 밖 | 안 |
| $ab$의 류 | $ab, bab, aab$ | 안 | 밖 |

세 줄이 모두 다르므로 세 류는 서로 다릅니다. $a$를 붙이면 모두 밖이고, 두 글자 이상을 붙이면 붙인 단어의 끝 두 글자만으로 답이 정해지므로 더 나뉘지 않습니다.
:::

:::example[모두 다른 동치류에 드는 단어들]
$L = \{a^n b^n : n \ge 0\}$이라 합시다. $i \ne j$이면 $a^i b^i \in L$이고 $a^j b^i \notin L$이므로 $b^i$가 $a^i$와 $a^j$를 구별합니다. 따라서 $\varepsilon, a, a^2, a^3, \dots$은 둘씩 동치가 아니고, 동치류는 무한히 많습니다. 한편 $ba$와 $bab$는 뒤에 무엇을 붙여도 $L$에 들지 않으므로 동치입니다.
:::

:::counterexample[앞에 이어 붙이기와는 맞지 않을 수 있다]
첫 예시의 $L$에서 $\varepsilon \equiv_L b$입니다. 그러나 앞에 $a$를 붙인 $a$와 $ab$는 동치가 아닙니다. $ab \in L$이고 $a \notin L$이기 때문입니다. (1)은 뒤에 이어 붙이는 것만 말합니다.
:::

## 확인 질문

:::check[길이가 3 의 배수인 단어 전체의 언어에서 동치류는 몇 개일까요?]
알파벳이 공집합이 아니면 셋입니다. $u$ 뒤에 $z$를 붙인 것이 언어에 드는지는 $|u|$를 $3$으로 나눈 나머지만으로 정해지고, 나머지가 다른 두 단어는 한쪽의 길이를 $3$의 배수로 맞추는 $z$가 구별합니다.
:::

:::check[L 이 공집합이면 동치류는 몇 개일까요? 빈 단어 하나로 된 언어이면 어떨까요?]
$L = \emptyset$이면 모든 왼쪽 몫이 $\emptyset$이므로 하나입니다. $L = \{\varepsilon\}$이고 $\Sigma \ne \emptyset$이면 $\varepsilon^{-1}L = \{\varepsilon\}$이고 $u \ne \varepsilon$일 때 $u^{-1}L = \emptyset$이므로 둘입니다.
:::
