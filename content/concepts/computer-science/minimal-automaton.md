---
title: 최소 오토마톤
title_en: Minimal Automaton
aliases: [오토마톤의 사상, 오토마톤의 동형, 상태의 언어, 구별되는 상태, 최소 오토마톤의 유일성, minimal DFA, morphism of automata, uniqueness of the minimal automaton]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 같은 언어를 받아들이는 결정적 유한 오토마톤 가운데 상태가 가장 적은 것을 최소 오토마톤이라 한다. 모든 상태가 도달 가능한 오토마톤에서 왼쪽 몫 오토마톤으로 가는 사상이 정확히 하나 있다. 최소인 것은 정확히 모든 상태가 도달 가능하고 서로 다른 두 상태가 구별될 때이며, 최소 오토마톤은 상태의 이름을 바꾸는 것을 빼면 하나뿐이다.
requires: [myhill-nerode-theorem, nerode-equivalence, left-quotient-of-a-language, deterministic-finite-automaton, formal-language, nondeterministic-finite-automaton, injective-surjective-bijective, inverse-function, function-composition, image-of-finite-set, subset-of-finite-set, string-of-symbols]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "3절, p.9 (최소 오토마톤이 동형을 빼고 하나라는 것, 동치인 상태를 합치기)"
    checked: original
    note: "출처는 상태들의 일대일 대응으로 유일성을 설명한다. 이 항목은 왼쪽 몫 오토마톤으로 가는 사상을 만들어 (2)에서 유일성까지 얻는다."
  - ref: wingbrant-regular-languages-derivatives
    loc: "4.2절, p.32, Definition 26, p.33, Definition 27; 4.3절, p.38, Definition 29; p.39, Theorem 31"
    checked: original
    note: "상태의 언어는 Definition 26 에 있고, Definition 27 의 동치인 상태는 상태의 언어가 같은 두 상태이다. (4)는 Theorem 31 이다."
  - ref: coq-reglang
    loc: "minimization.v:24 (coll), 26 (connected), 27 (collapsed), 28 (minimal), 32 (dfa_iso), 294 (minimalP), 302 (minimal_iso)"
    checked: original
    note: "(3)의 (i)과 (ii)가 같다는 것이 minimalP, (4)의 동형이 있다는 것이 minimal_iso 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 끝의 경우와 무작위 오토마톤에서 진술을 다시 셈하고, 출처가 적지 않은 것에 관한 문장을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤, $\hat{\delta}$, 도달 가능하다는 말은 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이다. $\mathcal{Q}_L$은 [[nerode-equivalence|언어가 정하는 동치관계]]의 것이고, 왼쪽 몫 오토마톤 $\mathcal{A}_L$은 [[myhill-nerode-theorem|마이힐–네로드 정리]]의 것이다. $\Sigma$가 알파벳이고 $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$, $\mathcal{A}' = (Q', \Sigma, \delta', q_0', F')$이 $\Sigma$ 위의 결정적 유한 오토마톤이라 하자.

**상태의 언어.** 상태 $q \in Q$에 대하여
$$
L_q = \{v \in \Sigma^* : \hat{\delta}(q, v) \in F\}
$$
를 $q$의 언어라 한다. $L_{q_0} = L(\mathcal{A})$이다. $p, q \in Q$가 $L_p \ne L_q$이면 두 상태가 **구별된다**(distinguishable)고 한다.

**사상.** 함수 $f : Q \to Q'$이 $\mathcal{A}$에서 $\mathcal{A}'$으로의 **사상**(morphism)인 것은 정확히 다음이 성립할 때이다: $f(q_0) = q_0'$이고, 모든 $q \in Q$와 $a \in \Sigma$에서 $f(\delta(q, a)) = \delta'(f(q), a)$이며, 모든 $q \in Q$에서 $q \in F$인 것은 정확히 $f(q) \in F'$일 때이다. [[injective-surjective-bijective|전단사]]인 사상을 **동형사상**(isomorphism)이라 하고, 동형사상이 있으면 두 오토마톤이 **동형**이라 한다.

**최소.** $L(\mathcal{A})$를 받아들이는 $\Sigma$ 위의 모든 결정적 유한 오토마톤의 상태가 $|Q|$개 이상이면 $\mathcal{A}$를 **최소 오토마톤**(minimal automaton)이라 한다.

다음이 성립한다. 아래에서 $L = L(\mathcal{A})$이다.

1. (사상의 성질) $f$가 $\mathcal{A}$에서 $\mathcal{A}'$으로의 사상이면, 모든 $q \in Q$와 $w \in \Sigma^*$에서 $f(\hat{\delta}(q, w)) = \hat{\delta}'(f(q), w)$이고 $q$의 언어와 $f(q)$의 언어가 같다. 특히 $L(\mathcal{A}) = L(\mathcal{A}')$이다. 사상의 합성은 사상이고, 동형사상의 역함수는 동형사상이다.
2. (왼쪽 몫 오토마톤으로 가는 사상) $\mathcal{Q}_L = \{L_q : q \in Q\text{는 도달 가능하다}\}$이다. $\mathcal{A}$의 모든 상태가 도달 가능하면, $\mathcal{A}$에서 $\mathcal{A}_L$로의 사상이 정확히 하나 있다. 그것은 $q$에 $L_q$를 대응시키는 함수이고 전사이다.
3. (최소일 조건) 다음 세 조건은 같다.
   - (i) $\mathcal{A}$는 최소 오토마톤이다.
   - (ii) $\mathcal{A}$의 모든 상태가 도달 가능하고, 서로 다른 두 상태는 모두 구별된다.
   - (iii) $\mathcal{A}$와 $\mathcal{A}_L$은 동형이다.
4. (유일성) $\mathcal{A}$와 $\mathcal{A}'$이 둘 다 최소 오토마톤이고 $L(\mathcal{A}) = L(\mathcal{A}')$이면, $\mathcal{A}$에서 $\mathcal{A}'$으로의 동형사상이 정확히 하나 있다.
:::

:::english
Automata, $\hat{\delta}$ and reachable states are as in "deterministic finite automaton". $\mathcal{Q}_L$ is as in "the equivalence relation of a language", and the left quotient automaton $\mathcal{A}_L$ is as in "Myhill–Nerode theorem". Let $\Sigma$ be an alphabet and let $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$ and $\mathcal{A}' = (Q', \Sigma, \delta', q_0', F')$ be deterministic finite automata over $\Sigma$.

**The language of a state.** For a state $q \in Q$,
$$
L_q = \{v \in \Sigma^* : \hat{\delta}(q, v) \in F\}
$$
is called the language of $q$. We have $L_{q_0} = L(\mathcal{A})$. States $p, q \in Q$ are **distinguishable** if $L_p \ne L_q$.

**Morphisms.** A function $f : Q \to Q'$ is a **morphism** from $\mathcal{A}$ to $\mathcal{A}'$ exactly when $f(q_0) = q_0'$, $f(\delta(q, a)) = \delta'(f(q), a)$ for all $q \in Q$ and $a \in \Sigma$, and, for every $q \in Q$, $q \in F$ holds exactly when $f(q) \in F'$. A bijective morphism is called an **isomorphism**, and two automata are **isomorphic** if there is an isomorphism between them.

**Minimality.** $\mathcal{A}$ is a **minimal automaton** if every deterministic finite automaton over $\Sigma$ accepting $L(\mathcal{A})$ has at least $|Q|$ states.

The following hold, where $L = L(\mathcal{A})$.

1. (Properties of morphisms) If $f$ is a morphism from $\mathcal{A}$ to $\mathcal{A}'$, then $f(\hat{\delta}(q, w)) = \hat{\delta}'(f(q), w)$ for all $q \in Q$ and $w \in \Sigma^*$, and the language of $q$ equals the language of $f(q)$. In particular $L(\mathcal{A}) = L(\mathcal{A}')$. A composition of morphisms is a morphism, and the inverse function of an isomorphism is an isomorphism.
2. (The morphism to the left quotient automaton) $\mathcal{Q}_L = \{L_q : q \in Q\text{ is reachable}\}$. If every state of $\mathcal{A}$ is reachable, there is exactly one morphism from $\mathcal{A}$ to $\mathcal{A}_L$. It is the function sending $q$ to $L_q$, and it is surjective.
3. (Conditions for minimality) The following three conditions are equivalent.
   - (i) $\mathcal{A}$ is a minimal automaton.
   - (ii) Every state of $\mathcal{A}$ is reachable, and any two different states are distinguishable.
   - (iii) $\mathcal{A}$ and $\mathcal{A}_L$ are isomorphic.
4. (Uniqueness) If $\mathcal{A}$ and $\mathcal{A}'$ are both minimal automata and $L(\mathcal{A}) = L(\mathcal{A}')$, then there is exactly one isomorphism from $\mathcal{A}$ to $\mathcal{A}'$.
:::

## 직관

오토마톤에서 낭비는 두 가지입니다. 하나는 처음 상태에서 아무리 걸어도 갈 수 없는 방이고, 다른 하나는 앞으로 무슨 글자가 오든 늘 같은 답을 하는 두 방입니다. 앞의 것은 지우면 되고 뒤의 것은 하나로 합치면 됩니다. (3)은 이 두 가지 말고는 낭비가 없다고 말합니다. 낭비가 없으면 더 영리한 설계를 찾을 필요도 없습니다.

(2)의 사상은 상태마다 "여기서부터 받아들일 단어 전체"라는 이름표를 붙입니다. 이름표가 같은 상태들이 합쳐져 왼쪽 몫 오토마톤이 됩니다. 어떤 설계로 시작하든 이름표는 언어만으로 정해지는 집합 $\mathcal{Q}_L$에서 나오므로, 낭비를 없앤 끝은 언제나 같은 오토마톤입니다. (4)의 유일성이 여기에서 나옵니다.

## 증명

:::idea
상태 $q$에 언어 $L_q$를 대응시킨다. $q = \hat{\delta}(q_0, u)$이면 $L_q = u^{-1}L$이므로 이것은 왼쪽 몫 오토마톤으로 가는 사상이다.
:::

:::hint
$\delta(q, a)$의 언어가 $a^{-1}L_q$인지 봅시다.
:::

:::hint
(3)의 (i)에서 (ii)로 갈 때, 도달 가능하지 않은 상태가 있으면 상태를 줄일 수 있습니다. 그다음에는 (2)의 전사가 원소의 개수가 같은 두 유한집합 사이의 함수라는 것을 써 봅시다.
:::

:::proof
**(1)** $w$의 길이에 대한 귀납법을 쓴다. $w = \varepsilon$이면 두 쪽 다 $f(q)$이다. $w$에서 맞으면
$$
\begin{aligned}
f(\hat{\delta}(q, wa)) &= f(\delta(\hat{\delta}(q, w), a)) \\
&= \delta'(f(\hat{\delta}(q, w)), a) \\
&= \delta'(\hat{\delta}'(f(q), w), a) \\
&= \hat{\delta}'(f(q), wa)
\end{aligned}
$$
이다. 따라서 $\hat{\delta}(q, w) \in F$인 것은 정확히 $\hat{\delta}'(f(q), w) \in F'$일 때이고, $q$의 언어와 $f(q)$의 언어가 같다. $q = q_0$이면 $f(q_0) = q_0'$이므로 $L(\mathcal{A}) = L(\mathcal{A}')$이다.

$f : Q \to Q'$과 $g : Q' \to Q''$이 사상이면 $g(f(q_0))$은 처음 상태이고, $g(f(\delta(q, a))) = g(\delta'(f(q), a)) = \delta''(g(f(q)), a)$이며, $q \in F$, $f(q) \in F'$, $g(f(q)) \in F''$은 함께 성립하거나 함께 성립하지 않는다. $f$가 동형사상이고 $q' \in Q'$, $q = f^{-1}(q')$이면 $f(\delta(q, a)) = \delta'(q', a)$이므로 $f^{-1}(\delta'(q', a)) = \delta(f^{-1}(q'), a)$이고, $f^{-1}(q_0') = q_0$이며, $q' \in F'$인 것은 정확히 $f^{-1}(q') \in F$일 때이다. 전단사의 [[inverse-function|역함수]]는 전단사이므로 $f^{-1}$는 동형사상이다.

**(2)** $u \in \Sigma^*$이고 $q = \hat{\delta}(q_0, u)$이면 결정적 유한 오토마톤의 (1)에 의해 $\hat{\delta}(q, v) = \hat{\delta}(q_0, uv)$이므로
$$
\begin{aligned}
L_q &= \{v \in \Sigma^* : uv \in L\} \\
&= u^{-1}L
\end{aligned}
$$
이다. 도달 가능한 상태는 정확히 $\hat{\delta}(q_0, u)$ 꼴의 상태이므로 첫 문장이 나온다.

모든 상태가 도달 가능하다고 하자. 방금 보인 것에 의해 $f(q) = L_q$는 $Q$에서 $\mathcal{Q}_L$로의 전사 함수이다. $f(q_0) = L$은 $\mathcal{A}_L$의 처음 상태이다. 결정적 유한 오토마톤의 (2)에 의해 $\hat{\delta}(\delta(q, a), v) = \hat{\delta}(q, av)$이므로 $f(\delta(q, a)) = \{v : av \in L_q\} = a^{-1}L_q = \delta_L(f(q), a)$이다. $q \in F$인 것은 정확히 $\varepsilon \in L_q$일 때, 곧 $f(q) \in F_L$일 때이다. 따라서 $f$는 사상이다.

$g$도 $\mathcal{A}$에서 $\mathcal{A}_L$로의 사상이라 하자. (1)에 의해 $L_q$는 $\mathcal{A}_L$의 상태 $g(q)$의 언어이다. 마이힐–네로드 정리의 (2)에 의해 상태 $M$에서 $v$를 읽으면 $v^{-1}M$이 되고, 이것이 $F_L$의 원소인 것은 정확히 $\varepsilon \in v^{-1}M$, 곧 $v \in M$일 때이다. 그러므로 $\mathcal{A}_L$에서 상태 $M$의 언어는 $M$ 자신이다. 따라서 $g(q) = L_q = f(q)$이다.

**(3)** (i)을 가정하자. 도달 가능한 상태 전체의 집합을 $R$이라 하면 결정적 유한 오토마톤의 (7)에 의해 상태의 집합이 $R$인 오토마톤이 $L$을 받아들인다. $R \ne Q$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $|R| < |Q|$이므로 (i)에 어긋난다. 따라서 $R = Q$이고, (2)의 전사 $f : Q \to \mathcal{Q}_L$이 있다. $\mathcal{A}_L$이 $L$을 받아들이므로 (i)에 의해 $|\mathcal{Q}_L| \ge |Q|$이다. $f$가 단사가 아니면 [[image-of-finite-set|유한집합의 상]]의 (3)에 의해 $|\mathcal{Q}_L| = |f(Q)| < |Q|$이므로 $f$는 단사이다. 곧 서로 다른 두 상태의 언어는 다르다. 이것이 (ii)이다.

(ii)를 가정하면 (2)의 사상 $f$는 전사이고, 서로 다른 두 상태의 언어가 다르므로 단사이다. 따라서 $f$는 동형사상이고 (iii)이 성립한다.

(iii)을 가정하면 $|Q| = |\mathcal{Q}_L|$이고, 마이힐–네로드 정리의 (1)에 의해 $L$을 받아들이는 오토마톤의 상태는 $|\mathcal{Q}_L|$개 이상이다. 따라서 (i)이 성립한다.

**(4)** (3)과 (2)에 의해 $q$에 그 언어를 대응시키는 함수 $f$와 $f'$은 $\mathcal{A}$와 $\mathcal{A}'$에서 $\mathcal{A}_L$로의 동형사상이다. (1)에 의해 [[function-composition|합성]] $(f')^{-1} \circ f$는 $\mathcal{A}$에서 $\mathcal{A}'$으로의 동형사상이다. $g$가 $\mathcal{A}$에서 $\mathcal{A}'$으로의 동형사상이면 $f' \circ g$는 $\mathcal{A}$에서 $\mathcal{A}_L$로의 사상이므로 (2)에 의해 $f' \circ g = f$이고 $g = (f')^{-1} \circ f$이다.
:::

## 예시와 반례

:::example[쓸데없이 많이 기억하는 오토마톤]
$\Sigma = \{a, b\}$이고, $a$와 $b$가 나온 횟수가 짝수인지 홀수인지를 둘 다 기억하는 오토마톤을 생각합시다. 상태 $(i, j)$에서 $i$는 $a$의 횟수를, $j$는 $b$의 횟수를 $2$로 나눈 나머지입니다. 처음 상태는 $(0, 0)$이고, 끝 상태를 $(0, 0)$과 $(0, 1)$로 하면 $a$가 짝수 번 나오는 단어를 받아들입니다.

| 상태 | $a$ | $b$ | 상태의 언어 |
|---|---|---|---|
| $(0, 0)$ | $(1, 0)$ | $(0, 1)$ | $a$가 짝수 번 |
| $(0, 1)$ | $(1, 1)$ | $(0, 0)$ | $a$가 짝수 번 |
| $(1, 0)$ | $(0, 0)$ | $(1, 1)$ | $a$가 홀수 번 |
| $(1, 1)$ | $(0, 1)$ | $(1, 0)$ | $a$가 홀수 번 |

네 상태가 모두 도달 가능하지만 언어는 두 가지뿐입니다. (2)의 사상은 $(i, j)$를 $i$로 정해지는 언어로 보내고, 최소 오토마톤의 상태는 $2$개입니다.
:::

:::counterexample[도달 가능하지 않은 상태가 있으면]
$\Sigma = \{a\}$이고 상태가 $0$, $1$이며 $\delta(0, a) = 0$, $\delta(1, a) = 1$, 처음 상태가 $0$, $F = \{0\}$이라 합시다. 언어는 $L = \Sigma^*$이고 $\mathcal{Q}_L = \{\Sigma^*\}$입니다. 상태 $1$의 언어는 $\emptyset$이므로, (1)에 의해 이 오토마톤에서 $\mathcal{A}_L$로 가는 사상은 없습니다. (2)에서 모든 상태가 도달 가능하다는 가정을 뺄 수 없습니다.
:::

:::counterexample[비결정적 오토마톤에서는 가장 작은 것이 둘일 수 있다]
$\Sigma = \{a\}$ 위에서 길이가 $1$ 이상인 단어 전체를 받아들이는 [[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]을 찾읍시다. 상태가 $0$, $1$이고 처음 상태가 $0$, 끝 상태가 $1$일 때 전이를 $(0, a, 0)$, $(0, a, 1)$로 두어도 되고 $(0, a, 1)$, $(1, a, 1)$로 두어도 됩니다. 상태가 하나이면 처음 상태가 끝 상태여서 $\varepsilon$을 받아들이거나, 언어가 공집합이므로 $2$개가 가장 적습니다. 앞의 것은 제자리로 도는 전이가 처음 상태에, 뒤의 것은 끝 상태에 있으므로 이름만 바꾸어서는 같아지지 않습니다. (4)는 결정적 오토마톤에 관한 것입니다.
:::

## 확인 질문

:::check[최소 오토마톤에서 언어가 공집합인 상태는 몇 개까지 있을 수 있을까요?]
많아야 하나입니다. 서로 다른 두 상태의 언어는 달라야 하기 때문입니다. 한번 들어가면 결코 받아들이지 않는 상태는 하나로 모입니다.
:::

:::check[L 의 최소 오토마톤에서 끝 상태를 나머지 상태와 맞바꾸면 L 의 여집합의 최소 오토마톤이 될까요?]
됩니다. 도달 가능한 상태는 그대로이고, 상태 $q$의 언어는 $L_q$에서 $\Sigma^* - L_q$로 바뀌므로 서로 다른 두 상태는 여전히 구별됩니다. (3)의 (ii)를 만족합니다.
:::
