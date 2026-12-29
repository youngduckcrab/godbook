---
title: 구문 모노이드
title_en: Syntactic Monoid
aliases: [구문 합동, 언어의 구문 모노이드, 구문 준동형, syntactic monoid, syntactic congruence, syntactic homomorphism]
kind: definition
field: computer-science
msc: ["68Q70", "68Q45", "20M35"]
level: undergrad
summary: 두 단어의 앞과 뒤에 무엇을 똑같이 붙여도 언어에 드는지가 늘 같으면 두 단어를 한 묶음으로 본다. 이 관계가 이어 붙이기와 양쪽으로 맞으므로 묶음끼리 곱할 수 있고, 그렇게 얻은 모노이드가 언어의 구문 모노이드이다. 단어를 자기 묶음으로 보내는 준동형이 그 언어를 알아본다.
requires: [recognition-by-a-finite-monoid, nerode-equivalence, monoid, free-monoid, binary-operation, operation-on-equivalence-classes, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, formal-language, string-of-symbols]
sources:
  - ref: bojanczyk-languages-finite-semigroups
    loc: "1.1절, pp.5–6, Lemma 1.3; pp.9–10, Theorem 1.7과 그 증명의 앞부분, p.9, 각주 5; 2장, p.37, Example 5"
    checked: original
    note: "출처는 증명 안에서 이 관계를 정의하고 syntactic congruence 라 부른다. (1)에 해당하는 것을 출처는 어렵지 않다고만 적고, (2)의 모노이드 구조는 Lemma 1.3 을 모노이드에 쓴 것에서 얻는다. 예시 '구문 모노이드가 무한한 언어'처럼 정규언어가 아닌 언어에도 정리가 쓰인다는 것은 각주 5 에 있다. 확인 질문 'a 가 짝수 번 나오는 단어 전체의 구문 모노이드는 무엇일까요?'와 비슷하게, Example 5 는 글자가 하나일 때 길이가 짝수인 단어의 구문 모노이드가 원소가 둘인 군이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 언어에서 구문 모노이드와 단어의 개수를 셈해 맞추고 곱과 합성의 순서를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
언어는 [[formal-language|언어와 언어의 연산]]의 것이고, 언어를 알아본다는 말은 [[recognition-by-a-finite-monoid|유한 모노이드로 언어 알아보기]]의 것이다. $\equiv_L$은 [[nerode-equivalence|언어가 정하는 동치관계]]의 것이다. $\Sigma^*$는 [[free-monoid|기호열의 모노이드]]의 (1)의 모노이드이다. $\Sigma$가 알파벳이고 $L \subseteq \Sigma^*$라 하자.

$u, v \in \Sigma^*$에 대하여, 모든 $x, y \in \Sigma^*$에서 $xuy \in L$과 $xvy \in L$이 함께 성립하거나 함께 성립하지 않으면 $u \sim_L v$로 쓴다. $\sim_L$을 $L$의 **구문 합동**(syntactic congruence)이라 한다. 다음이 성립한다.

1. (양쪽으로 맞는다) $\sim_L$은 $\Sigma^*$ 위의 [[equivalence-relation|동치관계]]이고 이어 붙이기와 호환된다. 곧 $u \sim_L u'$이고 $v \sim_L v'$이면 $uv \sim_L u'v'$이다.
2. (모노이드) $u$의 [[equivalence-class|동치류]]를 $[u]$로 쓰면, $[u][v] = [uv]$로 정한 연산으로 $\Sigma^*/{\sim_L}$은 항등원이 $[\varepsilon]$인 모노이드이다. 이것을 $L$의 **구문 모노이드**(syntactic monoid)라 하고 $\operatorname{Syn}(L)$로 쓴다. $u$에 $[u]$를 대응시키는 함수 $h_L : \Sigma^* \to \operatorname{Syn}(L)$은 전사인 모노이드 준동형이고 $L$을 알아본다. $h_L$을 $L$의 **구문 준동형**이라 한다.
3. (오른쪽만 보는 관계와의 비교) $u \sim_L v$인 것은 정확히 모든 $x \in \Sigma^*$에서 $xu \equiv_L xv$일 때이다. 특히 $u \sim_L v$이면 $u \equiv_L v$이다.
4. (여집합) $L$과 $\Sigma^* - L$의 구문 합동은 같다. 따라서 $\operatorname{Syn}(\Sigma^* - L) = \operatorname{Syn}(L)$이다.
:::

:::english
Languages are as in "languages and operations on languages", and recognizing a language is as in "recognizing a language by a finite monoid". $\equiv_L$ is as in "the equivalence relation of a language". $\Sigma^*$ is the monoid of (1) of "monoid of strings". Let $\Sigma$ be an alphabet and $L \subseteq \Sigma^*$.

For $u, v \in \Sigma^*$ write $u \sim_L v$ if, for all $x, y \in \Sigma^*$, either both or neither of $xuy \in L$ and $xvy \in L$ hold. We call $\sim_L$ the **syntactic congruence** of $L$. The following hold.

1. (Compatible on both sides) $\sim_L$ is an equivalence relation on $\Sigma^*$ and is compatible with concatenation: if $u \sim_L u'$ and $v \sim_L v'$, then $uv \sim_L u'v'$.
2. (The monoid) Write $[u]$ for the equivalence class of $u$. With the operation $[u][v] = [uv]$, $\Sigma^*/{\sim_L}$ is a monoid with identity $[\varepsilon]$. It is called the **syntactic monoid** of $L$ and is written $\operatorname{Syn}(L)$. The function $h_L : \Sigma^* \to \operatorname{Syn}(L)$ sending $u$ to $[u]$ is a surjective monoid homomorphism and recognizes $L$. We call $h_L$ the **syntactic homomorphism** of $L$.
3. (Comparison with the one-sided relation) $u \sim_L v$ holds exactly when $xu \equiv_L xv$ for all $x \in \Sigma^*$. In particular $u \sim_L v$ implies $u \equiv_L v$.
4. (Complement) $L$ and $\Sigma^* - L$ have the same syntactic congruence. Hence $\operatorname{Syn}(\Sigma^* - L) = \operatorname{Syn}(L)$.
:::

## 직관

문장 속의 낱말 하나를 다른 낱말로 바꾸어도 문장이 맞는지가 달라지지 않는다면, 두 낱말은 문장에서 같은 구실을 합니다. 앞뒤에 어떤 말이 오든 늘 그렇다면 둘을 구별할 까닭이 없습니다. $u \sim_L v$는 $u$와 $v$가 $L$에 관해 이런 사이라는 뜻입니다.

앞 단원의 $\equiv_L$은 뒤에 붙이는 말만 보았습니다. 왼쪽부터 읽는 기계에는 그것으로 충분합니다. 그러나 조각을 가운데에서 떼어 따로 읽고 나중에 합치려면 앞에 무엇이 올지도 모르는 채로 구별해야 하므로 더 잘게 나누어야 합니다. 그 대가로 묶음끼리 곱할 수 있습니다. $\equiv_L$의 묶음은 앞에 붙이기와 맞지 않아 일반으로는 곱할 수 없습니다.

## 성질의 증명

:::proof
**(1)** $\sim_L$의 조건은 $(x, y)$마다 "$xuy \in L$인가"의 답이 $u$와 $v$에서 같다는 것이므로 반사적이고 대칭적이고 추이적이다. $u \sim_L u'$이고 $v \in \Sigma^*$라 하자. $x, y \in \Sigma^*$이면 $x(uv)y = xu(vy)$이고 $x(u'v)y = xu'(vy)$이므로, $u \sim_L u'$의 조건을 $x$와 $vy$에 쓰면 $uv \sim_L u'v$이다. $x(vu)y = (xv)uy$이므로 조건을 $xv$와 $y$에 쓰면 $vu \sim_L vu'$이다. [[operation-on-equivalence-classes|동치류 위의 연산]]의 (3)에 의해 이어 붙이기는 $\sim_L$과 호환된다.

**(2)** 동치류 위의 연산의 (2)와 (4)에 의해 $[u][v] = [uv]$인 연산이 하나로 정해지고, 결합법칙을 만족하며 $[\varepsilon]$이 항등원이다. $h_L(uv) = [uv] = h_L(u)h_L(v)$이고 $h_L(\varepsilon) = [\varepsilon]$이므로 $h_L$은 [[monoid|모노이드]] 준동형이고, 동치류는 모두 $[u]$ 꼴이므로 전사이다. $h_L(u) = h_L(v)$이면 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 $u \sim_L v$이고, $x = y = \varepsilon$으로 두면 $u \in L$과 $v \in L$은 함께 성립하거나 함께 성립하지 않는다. 유한 모노이드로 언어 알아보기의 (1)에 의해 $h_L$은 $L$을 알아본다.

**(3)** 언어가 정하는 동치관계에 의해 $xu \equiv_L xv$인 것은 정확히 모든 $y$에서 $xuy \in L$과 $xvy \in L$이 함께 성립하거나 함께 성립하지 않을 때이다. 이것이 모든 $x$에서 성립한다는 것이 $u \sim_L v$의 정의이다. $x = \varepsilon$으로 두면 뒤 문장이 나온다.

**(4)** $xuy \in \Sigma^* - L$인 것은 정확히 $xuy \notin L$일 때이므로 두 언어의 구문 합동의 조건은 같다.
:::

## 예시와 반례

:::example[a 로 끝나는 단어의 구문 모노이드]
$\Sigma = \{a, b\}$이고 $L$이 $a$로 끝나는 단어 전체라 합시다. $xuy \in L$인지는 $y \ne \varepsilon$이면 $y$만 보고, $y = \varepsilon$이고 $u \ne \varepsilon$이면 $u$의 끝 글자만 보고 정해집니다. 그래서 $a$로 끝나는 단어끼리, $b$로 끝나는 단어끼리 동치이고, $\varepsilon$은 혼자입니다. $\operatorname{Syn}(L) = \{[\varepsilon], [a], [b]\}$이고 곱셈표는 다음과 같습니다. 행의 원소를 왼쪽에 곱합니다.

| | $[\varepsilon]$ | $[a]$ | $[b]$ |
|---|---|---|---|
| $[\varepsilon]$ | $[\varepsilon]$ | $[a]$ | $[b]$ |
| $[a]$ | $[a]$ | $[a]$ | $[b]$ |
| $[b]$ | $[b]$ | $[a]$ | $[b]$ |
:::

:::counterexample[뒤만 보아서는 구별되지 않는 두 단어]
같은 $L$에서 $\varepsilon \equiv_L b$입니다. 뒤에 $z$를 붙인 $z$와 $bz$는, $z = \varepsilon$이면 둘 다 $L$의 밖이고 아니면 끝 글자가 같기 때문입니다. 그러나 앞에 $a$를 붙이면 $a \in L$이고 $ab \notin L$이므로 $\varepsilon \sim_L b$가 아닙니다. (3)의 뒤 문장의 역은 성립하지 않습니다. $L$의 왼쪽 몫은 $2$개이고 구문 모노이드의 원소는 $3$개입니다.
:::

:::example[구문 모노이드가 무한한 언어]
$L = \{a^n b^n : n \ge 0\}$이면 $i \ne j$일 때 $a^i \equiv_L a^j$가 아니므로 (3)에 의해 $a^i \sim_L a^j$도 아닙니다. 따라서 $\operatorname{Syn}(L)$은 무한집합입니다. 구문 모노이드는 정규언어가 아닌 언어에도 있습니다.
:::

## 확인 질문

:::check[L 이 공집합이면 구문 모노이드는 무엇일까요?]
어느 $x$, $y$에서도 $xuy \in L$이 아니므로 모든 단어가 동치이고, 원소가 하나인 모노이드입니다. (4)에 의해 $\Sigma^*$의 구문 모노이드도 같습니다.
:::

:::check[a 가 짝수 번 나오는 단어 전체의 구문 모노이드는 무엇일까요?]
$xuy$에서 $a$가 나오는 횟수의 짝홀은 $u$에서의 짝홀과 $x$, $y$에서의 짝홀로 정해지므로, $a$의 횟수의 짝홀이 같은 단어끼리 동치입니다. 원소는 $[\varepsilon]$과 $[a]$ 둘이고 $[a][a] = [\varepsilon]$입니다. 이 모노이드는 군입니다.
:::
