---
title: 에렌포이히트–프라이세 게임
title_en: Ehrenfeucht–Fraïssé games
aliases: [왔다 갔다 하기 게임, n판 게임, Ehrenfeucht game, Ehrenfeucht–Fraïssé game, back-and-forth game, EF game]
kind: definition
field: logic-foundations
msc: ["03C07", "03C13"]
level: undergrad
summary: 유한 부분 동형사상을 원소 하나씩 n 번 더 넓힐 수 있다는 것을 재귀로 정하고, 이것을 두 사람이 원소를 번갈아 짝짓는 게임의 말로 읽는다. 제한과 역과 합성, 넓힐 수 있음을 확인하는 방법, 동형인 두 구조에서는 언제까지나 넓힐 수 있다는 것, 원소가 m 개인 구조에서는 m + 1 번이면 동형까지 정해진다는 것을 증명한다.
requires: [first-order-language, structure-for-a-language, extension-order-on-partial-functions, adding-or-removing-an-element, image-and-preimage, power-set, partial-isomorphism, isomorphic-structures, finite-set, recursion-theorem, mathematical-induction, back-and-forth-theorem]
sources:
  - ref: open-logic-project-text
    loc: "Partial Isomorphisms 절, I_n 의 Definition 과 ≈_n 의 Definition, content/model-theory/basics/partial-iso.tex:143–165"
    checked: original
    note: "출처는 길이가 같은 두 열 사이의 관계 I_n 을 재귀로 정한다. I_0(𝐚, 𝐛)는 두 열이 같은 원자 논리식을 만족시킨다는 것이고, I_{n+1}(𝐚, 𝐛)는 모든 a 에 I_n(𝐚a, 𝐛b)인 b 가 있고 거꾸로도 그렇다는 것이다. I_n(∅, ∅)이면 ≈_n 으로 쓴다. 이 항목은 열 대신 부분함수로 적고, 부분 동형사상의 (1)의 (ii)에 의해 두 열이 같은 원자 논리식을 만족시키는 것과 짝지은 집합이 부분 동형사상인 것이 같으므로 EF_n 은 I_n 과 같은 조건이다. 단위행렬의 기호와 구조의 해석 I 와 겹치지 않게 EF_n 으로 쓴다. 출처의 ≈_n 은 유한한 순서와 깊이의 항목이 정수 사이의 관계에 쓰는 기호와 다르다. 출처는 이 정의를 게임이라 부르지 않는다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "3절 Ehrenfeucht games, 게임의 규칙과 Example 3.1 뒤의 문단, p.12; 각주 4, p.13; 1.2.2절, K_n 과 K_{n+1} 에 관한 문단, p.6"
    checked: original
    note: "출처는 두 사람 Spoiler 와 Duplicator 가 r 판을 두는 게임을 적는다. 판마다 Spoiler 가 두 그래프 가운데 하나에서 꼭짓점을 고르고 Duplicator 가 다른 그래프에서 답하며, 판마다 짝지은 대응이 부분 동형사상이면 Duplicator 가 이긴다. 조약돌이 k 개이고 옮길 수 있는 꼴이 기본이고, k = r 이면 옮기지 않는 꼴로 바꾸어도 결과가 같다고 한다. 이 항목의 게임은 뒤의 꼴이다. 출처는 그래프만 다루고, 이기는 전략이라는 말의 정의를 따로 적지 않는다. 각주 4 는 게임을 정식으로 들여온 사람이 에렌포이히트이고, 그 전에 프라이세가 부분 동형사상의 말로 사실상 같은 결과를 얻었다고 적는다. p.6 은 꼭짓점이 n 개와 n + 1 개인 완전그래프를 변수 n 개로는 구별하지 못한다고 적으며, 반례 '원소가 $m$개일 때 $m$판으로는 모자란 두 구조'와 같은 발상이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
어휘와 항 기호는 [[first-order-language|1차 언어]]의 것이고, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이다. 부분함수, $\operatorname{Par}(X, Y)$, $\operatorname{dom} h$, 확장은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이고, 제한 $h|_E$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]], 상은 [[image-and-preimage|상과 역상]], 멱집합 $\mathscr{P}$는 [[power-set|멱집합]]의 것이다. 유한 부분 동형사상, 왔다 갔다 하기 조건은 [[partial-isomorphism|부분 동형사상]]의 것이고, 동형사상과 동형 $\cong$은 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 것이며, 유한집합과 "원소를 $m$개 갖는다"는 [[finite-set|유한집합과 원소의 개수]]의 것이다. 아래에서 $M$은 어휘이고 $\mathfrak{M}$, $\mathfrak{M}'$, $\mathfrak{M}''$은 정의역이 차례로 $D$, $D'$, $D''$인 $M$-구조이며, $n$, $m$은 $0$ 이상인 정수이다.

**$n$번 더 넓힐 수 있는 부분 동형사상.** $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상 전체의 집합을 $\operatorname{EF}_0(\mathfrak{M}, \mathfrak{M}')$으로 쓴다. $\operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$이 정해졌을 때, 다음 두 조건을 만족하는 $h \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$ 전체의 집합을 $\operatorname{EF}_{n+1}(\mathfrak{M}, \mathfrak{M}')$으로 정한다.

- (앞으로) 모든 $a \in D$에 대하여 $h \cup \{(a, b)\} \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$인 $b \in D'$이 있다.
- (뒤로) 모든 $b \in D'$에 대하여 $h \cup \{(a, b)\} \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$인 $a \in D$가 있다.

이것은 $\mathscr{P}(\operatorname{Par}(D, D'))$에 [[recursion-theorem|재귀 정리]]를 쓴 정의이다. 두 구조가 분명하면 $\operatorname{EF}_n$으로 줄여 쓴다.

**게임의 말.** $h \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$이라는 것을 "**에렌포이히트–프라이세 게임**(Ehrenfeucht–Fraïssé game)에서 $h$까지 짝지었고 $n$판이 남았을 때 둘째가 이기게 둘 수 있다"고 읽고, $h \notin \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$이라는 것을 "첫째가 이기게 둘 수 있다"고 읽는다. 여기서 한 판은 첫째가 $D$나 $D'$에서 원소를 하나 고르고 둘째가 다른 쪽에서 원소를 하나 골라 둘을 짝짓는 것이고, 짝지은 것 전체가 끝까지 부분 동형사상이면 둘째가 이긴다. 게임, 판, 첫째, 둘째, "이기게 둘 수 있다"는 $\operatorname{EF}_n$에 드는지를 말하는 낱말일 뿐이다. 이 항목은 전략이라는 대상을 정하지 않고, 이 게임은 게임이론 입문 강의에서 정의한 게임과 다른 말이다.

다음이 성립한다.

1. (판이 줄면 더 쉽다) $\operatorname{EF}_{n+1} \subseteq \operatorname{EF}_n$이고, $n \le m$이면 $\operatorname{EF}_m \subseteq \operatorname{EF}_n$이다. $h \in \operatorname{EF}_{n+1}$, $a \in \operatorname{dom} h$이면 (앞으로)의 $b$는 $h(a)$뿐이고, $b$가 $h$의 값이면 (뒤로)의 $a$는 $h(a) = b$인 것뿐이다.
2. (제한) $h \in \operatorname{EF}_n$이고 $E \subseteq \operatorname{dom} h$이면 $h|_E \in \operatorname{EF}_n$이다. 특히 $\operatorname{EF}_n \ne \emptyset$인 것은 정확히 $\emptyset \in \operatorname{EF}_n$일 때이다.
3. (역과 합성)
   - (i) $h \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$인 것은 정확히 $h^{-1} \in \operatorname{EF}_n(\mathfrak{M}', \mathfrak{M})$일 때이다.
   - (ii) $h \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$, $h' \in \operatorname{EF}_n(\mathfrak{M}', \mathfrak{M}'')$이고 $h(\operatorname{dom} h) \subseteq \operatorname{dom} h'$이면, $a$에 $h'(h(a))$를 대응시키는 $\operatorname{dom} h$ 위의 함수는 $\operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}'')$의 원소이다.
4. (넓힐 수 있음을 확인하는 방법) $\mathcal{J}_0, \dots, \mathcal{J}_n$이 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상들의 집합이고, $1 \le i \le n$인 모든 정수 $i$와 $h \in \mathcal{J}_i$에서 다음이 성립한다고 하자. 모든 $a \in D$에 $h \cup \{(a, b)\} \in \mathcal{J}_{i-1}$인 $b \in D'$이 있고, 모든 $b \in D'$에 $h \cup \{(a, b)\} \in \mathcal{J}_{i-1}$인 $a \in D$가 있다. 그러면 $0 \le i \le n$인 모든 $i$에서 $\mathcal{J}_i \subseteq \operatorname{EF}_i$이다. 특히 $h \in \operatorname{EF}_0$이 $n + 1$에 대한 (앞으로)와 (뒤로)를 만족하면 $h \in \operatorname{EF}_{n+1}$이다.
5. (끝없이 넓힐 수 있는 경우) $\mathcal{I}$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상들의 집합이고 왔다 갔다 하기 조건을 만족하면, 모든 $n$에서 $\mathcal{I} \subseteq \operatorname{EF}_n$이다. 특히 $H$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상이면 $D$의 모든 유한 부분집합 $F$와 모든 $n$에서 $H|_F \in \operatorname{EF}_n$이다.
6. (한쪽에서만 고르기) $h \in \operatorname{EF}_n$이고 $a_1, \dots, a_n \in D$이면, $h \cup \{(a_1, b_1), \dots, (a_n, b_n)\}$이 부분 동형사상인 $b_1, \dots, b_n \in D'$이 있다. 따라서 $\operatorname{EF}_n \ne \emptyset$이고 $D$가 원소를 $n$개 갖는 부분집합을 가지면 $D'$도 그러하다.
7. (유한한 정의역) $D$가 원소를 $m$개 갖고 $\operatorname{EF}_{m+1}(\mathfrak{M}, \mathfrak{M}') \ne \emptyset$이면 $\mathfrak{M} \cong \mathfrak{M}'$이다.
:::

:::english
Let $M$ be a vocabulary, let $\mathfrak{M}$, $\mathfrak{M}'$, $\mathfrak{M}''$ be $M$-structures with domains $D$, $D'$, $D''$, and let $n, m \ge 0$ be integers.

**Partial isomorphisms that can be extended $n$ more times.** Let $\operatorname{EF}_0(\mathfrak{M}, \mathfrak{M}')$ be the set of all finite partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$. Given $\operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$, let $\operatorname{EF}_{n+1}(\mathfrak{M}, \mathfrak{M}')$ be the set of all $h \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$ satisfying the following two conditions.

- (Forth) For every $a \in D$ there is $b \in D'$ with $h \cup \{(a, b)\} \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$.
- (Back) For every $b \in D'$ there is $a \in D$ with $h \cup \{(a, b)\} \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$.

This is a definition by the recursion theorem in $\mathscr{P}(\operatorname{Par}(D, D'))$. We write $\operatorname{EF}_n$ when the two structures are clear.

**The language of games.** We read $h \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$ as "in the **Ehrenfeucht–Fraïssé game**, when $h$ has been matched and $n$ rounds remain, the second player can play so as to win", and $h \notin \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$ as "the first player can play so as to win". In one round the first player picks an element of $D$ or of $D'$, the second player picks an element of the other domain, and the two are matched; the second player wins if what has been matched is a partial isomorphism to the end. The words game, round, first player, second player and "can play so as to win" only express membership in $\operatorname{EF}_n$. We do not define strategies as objects, and these games are not the games defined in the course on game theory.

The following hold.

1. (Fewer rounds are easier) $\operatorname{EF}_{n+1} \subseteq \operatorname{EF}_n$, and $\operatorname{EF}_m \subseteq \operatorname{EF}_n$ if $n \le m$. If $h \in \operatorname{EF}_{n+1}$ and $a \in \operatorname{dom} h$, the only possible $b$ in (Forth) is $h(a)$; if $b$ is a value of $h$, the only possible $a$ in (Back) is the one with $h(a) = b$.
2. (Restrictions) If $h \in \operatorname{EF}_n$ and $E \subseteq \operatorname{dom} h$, then $h|_E \in \operatorname{EF}_n$. In particular $\operatorname{EF}_n \ne \emptyset$ if and only if $\emptyset \in \operatorname{EF}_n$.
3. (Inverses and composites)
   - (i) $h \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$ if and only if $h^{-1} \in \operatorname{EF}_n(\mathfrak{M}', \mathfrak{M})$.
   - (ii) If $h \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$, $h' \in \operatorname{EF}_n(\mathfrak{M}', \mathfrak{M}'')$ and $h(\operatorname{dom} h) \subseteq \operatorname{dom} h'$, then the function on $\operatorname{dom} h$ taking $a$ to $h'(h(a))$ belongs to $\operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}'')$.
4. (A way to verify extendability) Let $\mathcal{J}_0, \dots, \mathcal{J}_n$ be sets of finite partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$ such that for all integers $i$ with $1 \le i \le n$ and all $h \in \mathcal{J}_i$: for every $a \in D$ there is $b \in D'$ with $h \cup \{(a, b)\} \in \mathcal{J}_{i-1}$, and for every $b \in D'$ there is $a \in D$ with $h \cup \{(a, b)\} \in \mathcal{J}_{i-1}$. Then $\mathcal{J}_i \subseteq \operatorname{EF}_i$ for all $i$ with $0 \le i \le n$. In particular, if $h \in \operatorname{EF}_0$ satisfies (Forth) and (Back) for $n + 1$, then $h \in \operatorname{EF}_{n+1}$.
5. (Extending without end) If $\mathcal{I}$ is a set of finite partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$ with the back-and-forth property, then $\mathcal{I} \subseteq \operatorname{EF}_n$ for every $n$. In particular, if $H$ is an isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$, then $H|_F \in \operatorname{EF}_n$ for every finite subset $F$ of $D$ and every $n$.
6. (Picking on one side only) If $h \in \operatorname{EF}_n$ and $a_1, \dots, a_n \in D$, then there are $b_1, \dots, b_n \in D'$ such that $h \cup \{(a_1, b_1), \dots, (a_n, b_n)\}$ is a partial isomorphism. Hence if $\operatorname{EF}_n \ne \emptyset$ and $D$ has a subset with $n$ elements, so does $D'$.
7. (Finite domains) If $D$ has $m$ elements and $\operatorname{EF}_{m+1}(\mathfrak{M}, \mathfrak{M}') \ne \emptyset$, then $\mathfrak{M} \cong \mathfrak{M}'$.
:::

## 직관

왔다 갔다 하기 조건은 짝짓기를 언제까지나 이어 갈 수 있다는 것이었습니다. 두 구조가 문장으로 구별되더라도 짝짓기를 몇 번은 이어 갈 수 있습니다. $\operatorname{EF}_n$은 앞으로 몇 번을 더 버틸 수 있는지를 셉니다.

게임으로 생각하면 이해하기 쉽습니다. 첫째는 두 구조가 다르다는 것을 드러내려 하고, 둘째는 감추려 합니다. 판마다 첫째는 어느 구조에서든 원소를 고를 수 있고, 둘째는 다른 구조에서 똑같이 행동하는 원소를 찾아 답합니다. 남은 판이 $n$번일 때 지금 짝지은 상태가 둘째에게 안전하다는 것이 $h \in \operatorname{EF}_n$입니다. 첫째가 무엇을 고르든 답이 있어서, 답한 뒤의 상태가 남은 $n - 1$판에 대해 안전하면 됩니다. 재귀적 정의가 바로 이 문장입니다.

둘째가 어떻게 두어야 하는지를 통째로 적어 둔 계획을 전략이라 부르고 싶을 수 있습니다. 이 항목은 그런 대상을 만들지 않습니다. 필요한 것은 "첫째가 고른 뒤에 답이 있다"는 것뿐이고, 그것은 정의에 들어 있습니다.

(4)는 둘째가 지키는 규칙을 증명으로 바꾸는 방법입니다. "$i$판이 남았을 때는 이 조건을 유지한다"는 규칙을 집합 $\mathcal{J}_i$로 적고, 한 판을 둔 뒤 $\mathcal{J}_{i-1}$에 들어갈 수 있는지만 확인하면 됩니다.

## 성질의 증명

:::proof
**(1)** 첫 문장은 정의와 귀납법에서 나온다. $h \cup \{(a, b)\}$가 부분함수이고 $a \in \operatorname{dom} h$이면 $b = h(a)$이다. $b = h(a')$이고 $h \cup \{(a, b)\}$가 부분 동형사상이면 [[partial-isomorphism|부분 동형사상]]의 (2)에 의해 단사이므로 $a = a'$이다.

**(2)** $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 부분 동형사상의 (4)의 (i)이다. $n$에서 성립하고 $h \in \operatorname{EF}_{n+1}$, $E \subseteq \operatorname{dom} h$라 하자. $h \in \operatorname{EF}_n$이므로 $h|_E \in \operatorname{EF}_n$이다. $a \in D$이면 $h \cup \{(a, b)\} \in \operatorname{EF}_n$인 $b$가 있고, $h|_E \cup \{(a, b)\}$는 그것을 $E \cup \{a\}$로 제한한 것이므로 귀납 가정에 의해 $\operatorname{EF}_n$의 원소이다. $b \in D'$이면 $h \cup \{(a, b)\} \in \operatorname{EF}_n$인 $a$를 잡아 같은 말을 하면 된다. 둘째 문장은 $E = \emptyset$인 경우이다.

**(3)** (i) $n$에 대한 귀납법이다. $n = 0$이면 부분 동형사상의 (4)의 (ii)이다(역의 역은 자신이다). $(h \cup \{(a, b)\})^{-1} = h^{-1} \cup \{(b, a)\}$이므로 $h$에 대한 (앞으로)와 (뒤로)는 각각 $h^{-1}$에 대한 (뒤로)와 (앞으로)로 바뀐다.

(ii) $a$에 $h'(h(a))$를 대응시키는 $\operatorname{dom} h$ 위의 함수를 $h' \circ h$로 쓰고 $n$에 대한 귀납법을 쓴다. $n = 0$이면 부분 동형사상의 (4)의 (iii)이다. $n + 1$에서, $h$와 $h'$은 $\operatorname{EF}_n$의 원소이기도 하므로 귀납 가정에 의해 $h' \circ h \in \operatorname{EF}_n$이다. $a \in D$이면 $h \cup \{(a, b)\} \in \operatorname{EF}_n$인 $b \in D'$과 $h' \cup \{(b, c)\} \in \operatorname{EF}_n$인 $c \in D''$이 차례로 있고, 귀납 가정에 의해 두 함수를 이은 $(h' \circ h) \cup \{(a, c)\}$는 $\operatorname{EF}_n$의 원소이다. $c \in D''$이면 $h' \cup \{(b, c)\} \in \operatorname{EF}_n$인 $b$와 $h \cup \{(a, b)\} \in \operatorname{EF}_n$인 $a$를 차례로 잡는다.

**(4)** $i$에 대한 귀납법이다. $\mathcal{J}_0 \subseteq \operatorname{EF}_0$은 가정이다. $1 \le i \le n$이고 $\mathcal{J}_{i-1} \subseteq \operatorname{EF}_{i-1}$이라 하고 $h \in \mathcal{J}_i$라 하자. 가정에 의해 $h$는 $\operatorname{EF}_i$에 대한 (앞으로)와 (뒤로)를 만족한다. $h \in \operatorname{EF}_{i-1}$이면 된다. $D$는 공집합이 아니므로 $a \in D$가 있고, $h \cup \{(a, b)\} \in \mathcal{J}_{i-1} \subseteq \operatorname{EF}_{i-1}$인 $b$가 있다. $h$는 이것의 제한이므로 (2)에 의해 $h \in \operatorname{EF}_{i-1}$이다. 마지막 문장은 $\mathcal{J}_i = \operatorname{EF}_i$ ($i \le n$), $\mathcal{J}_{n+1} = \{h\}$에 앞의 것을 쓴 것이다.

**(5)** 부분 동형사상의 (8)의 (ii)의 $\mathcal{J} = \{h|_E : h \in \mathcal{I},\ E \subseteq \operatorname{dom} h\}$는 $\mathcal{I}$를 포함하고, 그 원소는 부분 동형사상의 (4)의 (i)에 의해 유한 부분 동형사상이며, 모든 $a \in D$와 $b \in D'$에 대하여 원소 하나씩 $\mathcal{J}$ 안에서 넓힐 수 있다. (4)를 $\mathcal{J}_0 = \cdots = \mathcal{J}_n = \mathcal{J}$에 쓴다. 동형사상에 관한 문장은 [[back-and-forth-theorem|왔다 갔다 하기 정리]]의 (6)에서 나온다.

**(6)** $n$에 대한 귀납법이다. $n = 0$이면 할 일이 없다. $n + 1$에서 $h \cup \{(a_1, b_1)\} \in \operatorname{EF}_n$인 $b_1$을 잡고 이것과 $a_2, \dots, a_{n+1}$에 귀납 가정을 쓴다. 둘째 문장에서는 (2)에 의해 $\emptyset \in \operatorname{EF}_n$이므로 $D$의 서로 다른 원소 $a_1, \dots, a_n$에 $h = \emptyset$으로 첫 문장을 쓴다. 얻은 부분 동형사상은 단사이므로 $b_1, \dots, b_n$은 서로 다르다.

**(7)** $D = \{a_1, \dots, a_m\}$이라 하자. (2)에 의해 $\emptyset \in \operatorname{EF}_{m+1}$이다. (앞으로)를 $a_1, \dots, a_m$에 차례로 쓰면 $\operatorname{dom} h = D$인 $h \in \operatorname{EF}_1$을 얻는다. $b \in D'$이면 (뒤로)에 의해 $h \cup \{(a, b)\} \in \operatorname{EF}_0$인 $a \in D$가 있고, $a \in \operatorname{dom} h$이므로 (1)의 까닭으로 $b = h(a)$이다. 따라서 $h(D) = D'$이고, 부분 동형사상의 (5)에 의해 $h$는 동형사상이다.
:::

## 예시와 반례

:::example[원소가 셋인 순서와 넷인 순서에서 두 판]
$\{1, 2, 3\}$과 $\{1, 2, 3, 4\}$의 보통 순서를 $L_<$-구조로 봅시다. 두 판이면 둘째가 이기게 둘 수 있습니다. 첫째가 어느 쪽에서든 가장 작은 수를 고르면 둘째는 다른 쪽의 가장 작은 수로, 가장 큰 수를 고르면 가장 큰 수로, 그 밖의 수를 고르면 $2$로 답합니다. 어느 경우든 고른 수의 앞에 원소가 있는지와 뒤에 원소가 있는지가 두 순서에서 같으므로, 남은 한 판에도 답이 있습니다.

세 판이면 첫째가 이기게 둘 수 있습니다. 첫째가 $\{1, 2, 3, 4\}$에서 $2$를 고릅니다. 둘째가 $1$이나 $3$으로 답하면 앞이나 뒤에 원소가 없으므로 다음 판에 드러납니다. 둘째가 $2$로 답하면 뒤에 남은 원소가 하나와 둘입니다. 첫째가 $\{1, 2, 3, 4\}$에서 $3$을 고르면 둘째는 $3$으로 답할 수밖에 없고, 마지막 판에 첫째가 $4$를 고르면 답이 없습니다.
:::

:::counterexample[원소가 $m$개일 때 $m$판으로는 모자란 두 구조]
$m$이 자연수이고 빈 언어의 두 구조의 정의역이 $\{1, \dots, m\}$과 $\{1, \dots, m + 1\}$이라 합시다. 빈 언어에서는 정의역이 유한한 단사가 모두 유한 부분 동형사상입니다. 원소를 $i$개 짝지은 상태에서 $m - i$판이 남아 있으면, $i < m$이므로 어느 쪽에도 쓰지 않은 원소가 있어 답할 수 있습니다. 그래서 $\emptyset \in \operatorname{EF}_m$이지만 두 구조는 동형이 아닙니다. (7)의 $m + 1$을 $m$으로 줄일 수 없습니다.
:::

:::counterexample[항 기호 때문에 시작부터 지는 게임]
어휘가 서로 다른 상수 기호 $c$, $d$로 되어 있고, $\mathfrak{M}$은 둘을 같은 원소로, $\mathfrak{M}'$은 다른 원소로 해석한다고 합시다. 문장 $c \doteq d$는 원자 논리식이고 두 구조에서 참이 다르므로 부분 동형사상의 (6)의 (i)에 의해 $\emptyset$도 부분 동형사상이 아닙니다. $\operatorname{EF}_0 = \emptyset$이고 모든 $n$에서 $\operatorname{EF}_n = \emptyset$입니다. $0$자리 항 기호가 없으면 $\emptyset \in \operatorname{EF}_0$은 늘 성립합니다.
:::

:::counterexample[(6)의 결론만으로는 부족한 두 순서]
$\{1, 2\}$와 $\{1, 2, 3\}$의 보통 순서를 봅시다. $\{1, 2\}$에서 어떤 두 원소를 고르든 $\{1, 2, 3\}$에 똑같이 놓인 두 원소가 있고, 거꾸로도 그렇습니다. 그러나 두 판 게임은 첫째가 이기게 둘 수 있습니다. $\{1, 2, 3\}$에서 $2$를 고르면 앞과 뒤에 모두 원소가 있는데 $\{1, 2\}$에는 그런 원소가 없습니다. 원소를 한꺼번에 보여 주는 것과 하나씩 답을 들으며 고르는 것은 다릅니다.
:::

## 확인 질문

:::check[첫째가 이미 짝지은 원소를 다시 고르면 어떻게 되는가?]
(1)에 의해 둘째의 답은 이미 짝지은 상대 하나뿐이고, 짝지은 집합은 그대로입니다. 판만 하나 줄어듭니다. 이렇게 고르는 것이 첫째에게 도움이 되지 않는다는 것이 $\operatorname{EF}_{n+1} \subseteq \operatorname{EF}_n$입니다.
:::

:::check[(4)의 증명에서 정의역이 공집합이 아니라는 것은 어디에 쓰이는가?]
$h \in \operatorname{EF}_{i-1}$을 얻는 데 쓰입니다. 원소 $a$를 하나 잡아 넓힌 것이 $\operatorname{EF}_{i-1}$에 있고, 그것을 제한해 $h$로 돌아옵니다. 구조의 정의역은 정의에 의해 공집합이 아닙니다.
:::

:::check[모든 $n$에서 $\emptyset \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$이면 왔다 갔다 하기 조건을 만족하는 공집합이 아닌 집합이 있는가?]
언제나 그렇지는 않습니다. 판 수를 미리 정한 게임을 모두 버티는 것과 끝을 정하지 않은 짝짓기를 이어 가는 것은 다른 조건입니다. $(\mathbb{N}, \le)$와, 그 뒤에 $(\mathbb{Z}, \le)$ 하나를 붙인 순서가 예입니다. 짝지은 원소들의 앞과 사이에 있는 원소의 개수가, $i$판이 남았을 때 양쪽에서 같거나 양쪽 모두 $2^i - 1$ 이상이게(무한히 많아도 됩니다) 유지하면 정해진 $n$판은 버틸 수 있습니다. 그러나 두 순서는 가산이고 순서동형이 아니므로 왔다 갔다 하기 정리의 (3)에 의해 그런 집합은 없습니다.
:::
