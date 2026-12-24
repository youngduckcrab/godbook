---
title: 에렌포이히트–프라이세 정리
title_en: The Ehrenfeucht–Fraïssé theorem
aliases: [에렌포이히트 정리, 프라이세의 정리, Ehrenfeucht theorem, Fraïssé theorem, Ehrenfeucht–Fraïssé theorem]
kind: theorem
field: logic-foundations
msc: ["03C07", "03C13"]
level: undergrad
summary: 부분 동형사상을 n 번 더 넓힐 수 있으면 짝지은 원소들은 깊이가 n 이하인 논리식으로 구별되지 않는다. 언어가 유한하고 함수 기호가 상수 기호뿐이면 거꾸로도 성립한다. 이것으로 깊이가 n 이하인 논리식이 동치를 빼면 유한 개뿐임을 보이고, 어떤 성질을 문장 하나로 말할 수 있는지를 가리는 판정법과 유한한 구조를 동형까지 정하는 문장을 얻는다.
requires: [first-order-language, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, formula-with-parameters, theory-and-elementary-equivalence, isomorphic-structures, quantifier-depth, ehrenfeucht-fraisse-game, finitely-many-formulas-of-bounded-depth, number-of-elements-is-unique, back-and-forth-theorem, mathematical-induction, partial-isomorphism, number-of-functions, countably-categorical-theory]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Partial Isomorphisms 절, Proposition prop:qr-finite, Theorem thm:b-n-f, Corollary cor:b-n-f, content/model-theory/basics/partial-iso.tex:122–133, 167–221"
    checked: original
    note: "출처의 Theorem 은 항 기호가 없는 언어에서 I_n(𝐚, 𝐛)이면 깊이가 n 이하인 논리식의 만족이 같고, 언어가 유한하면 역도 성립한다고 한다. (1)은 항 기호가 있어도 성립하는 꼴이고, 출처가 'an easy induction' 이라고만 적은 증명을 양화사 깊이의 (5)로 적었다. (2)의 역방향은 출처의 유한성 Proposition 대신 특성 논리식으로 증명한다. Corollary 가 (3)이고 Proposition 이 (4)의 k = 0 인 경우이다. 출처의 Proposition 은 상수를 허락하고 Theorem 은 'purely relational' 이라고만 적는데, 같은 말을 Proposition 에서는 상수까지 넣어 쓴다."
  - ref: open-logic-project-text
    loc: "Lindström's Theorem 절, Lemma lem:lindstrom 과 그 증명, content/model-theory/lindstrom/lindstrom-proof.tex:13–45"
    checked: original
    note: "출처의 Lemma 는 유한한 언어에서, 추상적인 논리의 문장이 어떤 n 에 대해 ≡_n 인 두 구조에서 늘 같은 값을 가지면 1차 문장과 동치라고 한다. 증명은 그 문장이 참인 구조마다 깊이 n 이하의 참인 문장을 모두 이은 것을 만들고 그것들의 선언을 잡는다. (5)의 (나)에서 (가)로 가는 증명과 같은 길이고, 이 항목은 깊이 n 이하의 참인 문장의 연언 대신 특성 논리식을 쓴다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "1.1절, 유한 그래프는 정의가능하다는 문단과 식 (3), 각주 1, p.4; 1.1절, Example 1.1 의 2, p.5; 1.2.2절, K_n 과 K_{n+1} 에 관한 문단, p.6; 2.2절, Theorem 2.4 와 그 증명, 2.3절, 첫 문단과 Lemma 2.5, p.11; 3절, Theorem 3.3 의 1, p.13"
    checked: original
    note: "Theorem 3.3 의 1 은 동형이 아닌 두 유한 그래프를 구별하는 문장의 깊이의 최솟값이 첫째에게 이기는 전략이 있는 판 수의 최솟값과 같다는 것이고, (3)을 그래프에 쓴 것이다. Theorem 2.4 는 깊이 k 인 문장의 가짓수에 상한을 주고, 그 증명은 문장이 참인 그래프 전체가 ≡_k 의 동치류의 합집합이므로 서로 동치가 아닌 문장이 꼭 2^{f(k)}개(f(k)는 동치류의 개수)라고 한다. (4)와 같은 논법이다. 2.3절은 두 그래프를 구별하는 문장의 깊이의 최솟값이 k 보다 큰 것이 G ≡_k H 와 같다고 적고, Lemma 2.5 는 유한 그래프 하나를 정하는 데 드는 깊이가 다른 그래프 하나하나와 구별하는 데 드는 깊이의 최댓값과 같다고 한다. 유한 그래프 하나를 정하는 식 (3)은 꼭짓점을 모두 늘어놓는 문장이고 깊이가 꼭짓점의 개수보다 1 크다. (6)의 깊이도 m + 1 이하이다. 각주 1 은 가산인 그래프 가운데 같은 1차 문장을 만족하면서 동형이 아닌 것이 있다고 적으며, 반례 '(6)은 무한한 구조로 넘어가지 않는다'가 순서에서 같은 현상을 본다. p.6 의 완전그래프 K_n 과 K_{n+1} 은 예시 '빈 언어에서 짝수 개'에서 원소의 개수가 하나 다른 두 집합과 같은 구실을 한다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
어휘, 언어, 함수 기호, 상수 기호는 [[first-order-language|1차 언어]]의 것이고, 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, $k$-논리식, $\mathfrak{M} \models A[\vec{a}]$, 빈 열 $\varepsilon$에서의 만족은 [[formula-with-parameters|원소를 넣은 논리식]]의 것이다. 초등 동치 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, 동형 $\cong$은 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 것이다. 양화사 깊이 $\operatorname{qr}$과 $\equiv_n$은 [[quantifier-depth|양화사 깊이]]의 것이고, $\operatorname{EF}_n$은 [[ehrenfeucht-fraisse-game|에렌포이히트–프라이세 게임]]의 것이며, $\mathrm{Hin}_{n,k}$, $\operatorname{hin}_n(\mathfrak{M}, \vec{a})$와 논리식의 유한집합 $S$의 선언 $\bigvee S$는 [[finitely-many-formulas-of-bounded-depth|깊이가 정해진 특성 논리식은 유한 개이다]]의 것이다. 원소의 개수 $|\cdot|$는 [[number-of-elements-is-unique]]의 것이다. 아래에서 $n$, $k$는 $0$ 이상인 정수이고, $\mathfrak{M}$, $\mathfrak{M}'$의 정의역은 $D$, $D'$이며, $\vec{a}$는 $D$의, $\vec{b}$는 $D'$의 원소의 길이 $k$인 열이다. (1)과 (5)의 앞부분에서는 $M$이 아무 어휘이고 구조는 $M$-구조이다. 나머지에서는 $L$이 유한집합이고 함수 기호가 모두 상수 기호인(하나도 없어도 된다) 언어이며 구조는 $L$-구조이다.

1. (게임에서 논리식으로) $M$이 어휘이고 $\{(a_1, b_1), \dots, (a_k, b_k)\} \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$이면, $\operatorname{qr}(A) \le n$인 모든 $k$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{b}]$일 때이다. 특히 $\emptyset \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$이면 $\mathfrak{M} \equiv_n \mathfrak{M}'$이고, 모든 $n$에서 $\emptyset \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$이면 $\mathfrak{M} \equiv \mathfrak{M}'$이다.
2. (에렌포이히트–프라이세 정리) $L$이 위와 같으면 다음은 서로 동치이다.
   - (가) $\{(a_1, b_1), \dots, (a_k, b_k)\} \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$이다.
   - (나) $\operatorname{qr}(A) \le n$이고 $k$-논리식인 모든 $L$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{b}]$일 때이다.
   - (다) $\operatorname{hin}_n(\mathfrak{M}, \vec{a}) = \operatorname{hin}_n(\mathfrak{M}', \vec{b})$이다.
3. (초등 동치) $L$이 위와 같으면, $\mathfrak{M} \equiv_n \mathfrak{M}'$인 것은 정확히 $\emptyset \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$일 때이고, $\mathfrak{M} \equiv \mathfrak{M}'$인 것은 정확히 모든 $n$에서 $\emptyset \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$일 때이다.
4. (깊이가 $n$ 이하인 논리식은 유한 가지이다) $L$이 위와 같고 $A$가 $k$-논리식인 $L$-논리식이며 $\operatorname{qr}(A) \le n$이라 하자. 그러면 $\mathrm{Hin}_{n,k}$의 부분집합 $S$로서, 모든 $L$-구조 $\mathfrak{M}$과 그 정의역의 원소의 길이 $k$인 모든 열 $\vec{a}$에서 $\mathfrak{M} \models A[\vec{a}]$인 것이 정확히 $\mathfrak{M} \models (\bigvee S)[\vec{a}]$일 때인 것이 있다. 따라서 깊이가 $n$ 이하인 $k$-논리식은, 모든 구조의 모든 열에서 만족이 같은 것을 하나로 보면 많아야 $2^{|\mathrm{Hin}_{n,k}|}$개이다.
5. (문장 하나로 말할 수 있는 성질의 판정) $\mathcal{Q}$와 $\mathcal{P}$가 구조에 관한 조건이라 하자.
   - (가) $\operatorname{qr}(A) \le n$인 문장 $A$로서, $\mathcal{Q}$를 만족하는 모든 구조 $\mathfrak{M}$에서 $\mathfrak{M} \models A$인 것이 정확히 $\mathfrak{M}$이 $\mathcal{P}$를 만족할 때인 것이 있다.
   - (나) $\mathcal{Q}$를 만족하는 모든 $\mathfrak{M}$, $\mathfrak{M}'$에서 $\mathfrak{M} \equiv_n \mathfrak{M}'$이고 $\mathfrak{M}$이 $\mathcal{P}$를 만족하면 $\mathfrak{M}'$도 $\mathcal{P}$를 만족한다.

   아무 어휘에서나 (가)이면 (나)이다. $L$이 위와 같으면 (나)이면 (가)이다. 따라서 모든 $n$에 대하여 $\mathcal{Q}$를 만족하고 $\mathfrak{M}_n \equiv_n \mathfrak{M}_n'$인 두 구조로서 $\mathfrak{M}_n$은 $\mathcal{P}$를 만족하고 $\mathfrak{M}_n'$은 만족하지 않는 것이 있으면, $\mathcal{Q}$를 만족하는 구조에서 $\mathcal{P}$와 같은 뜻인 문장은 없다.
6. (유한한 구조는 문장 하나로 정해진다) $L$이 위와 같고 $D$가 원소를 $m$개 가지며 $C = \operatorname{hin}_{m+1}(\mathfrak{M}, \varepsilon)$이면, $C$는 깊이가 $m + 1$ 이하인 $L$-문장이고 모든 $L$-구조 $\mathfrak{M}'$에서 $\mathfrak{M}' \models C$인 것은 정확히 $\mathfrak{M} \cong \mathfrak{M}'$일 때이다.
:::

:::english
Let $n, k \ge 0$ be integers, let $D$ and $D'$ be the domains of $\mathfrak{M}$ and $\mathfrak{M}'$, and let $\vec{a}$ and $\vec{b}$ be sequences of length $k$ in $D$ and $D'$. In (1) and in the first part of (5), $M$ is an arbitrary vocabulary and structures are $M$-structures. Elsewhere $L$ is a finite language all of whose function symbols are constant symbols (there may be none), and structures are $L$-structures.

1. (From games to formulas) If $M$ is a vocabulary and $\{(a_1, b_1), \dots, (a_k, b_k)\} \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$, then for every $k$-formula $A$ with $\operatorname{qr}(A) \le n$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{b}]$. In particular, if $\emptyset \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$, then $\mathfrak{M} \equiv_n \mathfrak{M}'$, and if $\emptyset \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$ for all $n$, then $\mathfrak{M} \equiv \mathfrak{M}'$.
2. (The Ehrenfeucht–Fraïssé theorem) For $L$ as above the following are equivalent.
   - (a) $\{(a_1, b_1), \dots, (a_k, b_k)\} \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$.
   - (b) For every $L$-formula $A$ that is a $k$-formula with $\operatorname{qr}(A) \le n$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{b}]$.
   - (c) $\operatorname{hin}_n(\mathfrak{M}, \vec{a}) = \operatorname{hin}_n(\mathfrak{M}', \vec{b})$.
3. (Elementary equivalence) For $L$ as above, $\mathfrak{M} \equiv_n \mathfrak{M}'$ if and only if $\emptyset \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$, and $\mathfrak{M} \equiv \mathfrak{M}'$ if and only if $\emptyset \in \operatorname{EF}_n(\mathfrak{M}, \mathfrak{M}')$ for all $n$.
4. (Formulas of rank at most $n$ are finite in number up to equivalence) Let $L$ be as above and let $A$ be an $L$-formula that is a $k$-formula with $\operatorname{qr}(A) \le n$. Then there is a subset $S$ of $\mathrm{Hin}_{n,k}$ such that for all $L$-structures $\mathfrak{M}$ and all sequences $\vec{a}$ of length $k$ in its domain, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M} \models (\bigvee S)[\vec{a}]$. Hence, if we identify formulas satisfied by the same sequences in all structures, there are at most $2^{|\mathrm{Hin}_{n,k}|}$ $k$-formulas of rank at most $n$.
5. (Which properties can be expressed by one sentence) Let $\mathcal{Q}$ and $\mathcal{P}$ be conditions on structures.
   - (a) There is a sentence $A$ with $\operatorname{qr}(A) \le n$ such that for every structure $\mathfrak{M}$ satisfying $\mathcal{Q}$, $\mathfrak{M} \models A$ if and only if $\mathfrak{M}$ satisfies $\mathcal{P}$.
   - (b) For all $\mathfrak{M}$, $\mathfrak{M}'$ satisfying $\mathcal{Q}$, if $\mathfrak{M} \equiv_n \mathfrak{M}'$ and $\mathfrak{M}$ satisfies $\mathcal{P}$, then $\mathfrak{M}'$ satisfies $\mathcal{P}$.

   For every vocabulary, (a) implies (b). For $L$ as above, (b) implies (a). Hence, if for every $n$ there are two structures satisfying $\mathcal{Q}$ with $\mathfrak{M}_n \equiv_n \mathfrak{M}_n'$ such that $\mathfrak{M}_n$ satisfies $\mathcal{P}$ and $\mathfrak{M}_n'$ does not, then no sentence is equivalent to $\mathcal{P}$ among the structures satisfying $\mathcal{Q}$.
6. (A finite structure is determined by one sentence) Let $L$ be as above, let $D$ have $m$ elements and let $C = \operatorname{hin}_{m+1}(\mathfrak{M}, \varepsilon)$. Then $C$ is an $L$-sentence of rank at most $m + 1$, and for every $L$-structure $\mathfrak{M}'$, $\mathfrak{M}' \models C$ if and only if $\mathfrak{M} \cong \mathfrak{M}'$.
:::

## 직관

[[back-and-forth-theorem|왔다 갔다 하기 정리]]는 짝짓기를 끝없이 이어 갈 수 있으면 두 구조가 모든 문장에서 같다고 했습니다. 이 정리는 그것을 횟수로 나눕니다. 짝짓기를 $n$번 이어 갈 수 있다는 것과 깊이가 $n$ 이하인 문장에서 같다는 것이 맞물립니다. 겹친 양화사 한 겹이 게임의 한 판입니다.

게임에서 논리식으로 가는 방향은 언어에 조건이 필요 없습니다. 거꾸로 가려면 둘째가 답을 찾아야 합니다. 첫째가 $a$를 골랐을 때 "$a$처럼 행동하는 원소가 있다"를 논리식 하나로 적을 수 있으면, 그 논리식이 다른 구조에서도 참이므로 답이 있습니다. $a$의 행동을 논리식 하나로 적은 것이 특성 논리식이고, 언어에 대한 두 조건은 이것을 적을 수 있게 해 줍니다.

(5)는 말할 수 없다는 것을 증명하는 방법입니다. 콤팩트성으로도 말할 수 없다는 것을 보일 수 있었지만, 콤팩트성이 만들어 주는 모형은 무한할 수 있습니다. 유한한 구조들 사이에서만 묻는 물음, 예컨대 "유한 그래프가 연결 그래프인지를 문장 하나로 말할 수 있는가"에는 그 모형이 답을 주지 못합니다. (5)에서는 $\mathcal{Q}$를 "정의역이 유한하다"로 두고, 닮은 유한 구조의 쌍을 $n$마다 보이면 됩니다.

## 증명

:::idea
(1)은 $n$에 대한 귀납이다. 깊이가 하나 큰 논리식을 비교하는 일은 [[quantifier-depth|양화사 깊이]]의 (5)에 의해 $\exists$ 하나로 시작하는 논리식을 비교하는 일이고, $\exists$의 증인을 게임의 한 판으로 옮긴다. (2)의 (다)에서 (가)로 갈 때는 특성 논리식이 같다는 것을 "원소를 하나 더 붙였을 때 나오는 특성 논리식들의 집합이 같다"로 풀어 쓴다.
:::

:::hint
$\mathfrak{M} \models (\exists x_{k+1} B)[\vec{a}]$이면 $B$를 성립시키는 $a$가 있다. 이 $a$를 첫째가 고른 것으로 보면 둘째의 답은 무엇을 해 주는가?
:::

:::hint
(4)와 (5)에서 $\operatorname{hin}_n$이 같은 열이나 구조는 깊이가 $n$ 이하인 논리식으로 구별되지 않는다. 그러면 $A$의 참은 어떤 유한집합의 원소에만 달려 있는가?
:::

:::proof
**(1)** $n$에 대한 [[mathematical-induction|귀납법]]으로 모든 $k$, $\vec{a}$, $\vec{b}$에서 한꺼번에 보인다. $h = \{(a_1, b_1), \dots, (a_k, b_k)\}$로 두면 $h$는 부분함수이고 $h \circ \vec{a} = \vec{b}$이다. $n = 0$이면 $\operatorname{qr}(A) = 0$인 $A$는 양화사 깊이의 (1)에 의해 양화사 없는 논리식이므로 [[partial-isomorphism|부분 동형사상]]의 (2)에서 나온다.

$n$에서 성립하고 $h \in \operatorname{EF}_{n+1}$이라 하자. 양화사 깊이의 (5)의 두 조건을 확인한다. (가)는 $h$가 부분 동형사상이라는 것에서 나온다. (나)를 보이려고 $B$가 $\operatorname{qr}(B) \le n$인 $(k+1)$-논리식이고 $\mathfrak{M} \models (\exists x_{k+1} B)[\vec{a}]$라 하자. 원소를 넣은 논리식의 (2)의 (ii)에 의해 $\mathfrak{M} \models B[\vec{a}, a]$인 $a \in D$가 있고, $h \cup \{(a, b)\} \in \operatorname{EF}_n$인 $b \in D'$이 있다. 귀납 가정을 $\vec{a} \frown \langle a \rangle$와 $\vec{b} \frown \langle b \rangle$에 쓰면 $\mathfrak{M}' \models B[\vec{b}, b]$이므로 $\mathfrak{M}' \models (\exists x_{k+1} B)[\vec{b}]$이다. 거꾸로는 (뒤로)를 써서 같은 말을 한다. 양화사 깊이의 (5)에 의해 깊이가 $n + 1$ 이하인 모든 $k$-논리식에서 만족이 같다.

나머지 주장은 $k = 0$인 경우와(원소를 넣은 논리식의 (4)의 (i)) 양화사 깊이의 (3)의 (ii)이다.

**(2)** (가)이면 (나)인 것은 (1)이다. (나)를 가정하고 $C = \operatorname{hin}_n(\mathfrak{M}, \vec{a})$라 하자. [[finitely-many-formulas-of-bounded-depth|깊이가 정해진 특성 논리식은 유한 개이다]]의 (1)에 의해 $C$는 깊이가 $n$ 이하인 $k$-논리식이고 $\mathfrak{M} \models C[\vec{a}]$이므로 $\mathfrak{M}' \models C[\vec{b}]$이다. 그 항목의 (2)에 의해 $C = \operatorname{hin}_n(\mathfrak{M}', \vec{b})$이므로 (다)이다.

(다)이면 (가)임을 $n$에 대한 귀납법으로 모든 $k$, $\vec{a}$, $\vec{b}$에서 한꺼번에 보인다. $n = 0$이면 특성 논리식의 항목의 (3)의 (i)과 부분 동형사상의 (1)의 (ii)에서 나온다. $n$에서 성립하고 $\operatorname{hin}_{n+1}(\mathfrak{M}, \vec{a}) = \operatorname{hin}_{n+1}(\mathfrak{M}', \vec{b})$라 하자. $h = \{(a_1, b_1), \dots, (a_k, b_k)\}$로 둔다. $a \in D$이면 그 항목의 (3)의 (ii)에 의해 $\operatorname{hin}_n(\mathfrak{M}, \vec{a} \frown \langle a \rangle) = \operatorname{hin}_n(\mathfrak{M}', \vec{b} \frown \langle b \rangle)$인 $b \in D'$이 있고, 귀납 가정에 의해 $h \cup \{(a, b)\} \in \operatorname{EF}_n$이다. $b \in D'$이 먼저 주어져도 같다. 이런 $a$와 $b$가 하나라도 있고($D \ne \emptyset$) $h$는 $h \cup \{(a, b)\}$의 제한이므로 [[ehrenfeucht-fraisse-game|에렌포이히트–프라이세 게임]]의 (2)에 의해 $h \in \operatorname{EF}_n$이다. 따라서 $h \in \operatorname{EF}_{n+1}$이다.

**(3)** (2)를 $k = 0$에 쓴 것과 양화사 깊이의 (3)의 (ii)이다.

**(4)** $C \in \mathrm{Hin}_{n,k}$ 가운데 "$\mathfrak{M}_0 \models C[\vec{c}]$이고 $\mathfrak{M}_0 \models A[\vec{c}]$인 $L$-구조 $\mathfrak{M}_0$과 열 $\vec{c}$가 있다"를 만족하는 것 전체의 집합을 $S$라 하자. $\mathfrak{M} \models A[\vec{a}]$이면 $\operatorname{hin}_n(\mathfrak{M}, \vec{a}) \in S$이므로 $\mathfrak{M} \models (\bigvee S)[\vec{a}]$이다. 거꾸로 $\mathfrak{M} \models C[\vec{a}]$인 $C \in S$가 있으면 $\mathfrak{M}_0$과 $\vec{c}$가 있어 $\operatorname{hin}_n(\mathfrak{M}, \vec{a}) = C = \operatorname{hin}_n(\mathfrak{M}_0, \vec{c})$이고, (2)의 (다)이면 (나)인 것에 의해 $\mathfrak{M}_0 \models A[\vec{c}]$에서 $\mathfrak{M} \models A[\vec{a}]$가 나온다. 둘째 문장은 $\mathrm{Hin}_{n,k}$의 부분집합이 $2^{|\mathrm{Hin}_{n,k}|}$개라는 것이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)).

**(5)** (가)를 가정한다. $\mathfrak{M} \equiv_n \mathfrak{M}'$이면 $A$의 참이 두 구조에서 같으므로 (나)이다. $L$이 위와 같고 (나)를 가정한다. $C \in \mathrm{Hin}_{n,0}$ 가운데 $\mathcal{Q}$와 $\mathcal{P}$를 만족하는 어떤 구조에서 참인 것 전체의 집합을 $S$라 하고 $A = \bigvee S$로 둔다. 특성 논리식의 항목의 (1)과 양화사 깊이의 (2)의 (i)에 의해 $A$는 깊이가 $n$ 이하인 문장이다. $\mathfrak{M}$이 $\mathcal{Q}$를 만족한다고 하자. $\mathfrak{M}$이 $\mathcal{P}$도 만족하면 $\operatorname{hin}_n(\mathfrak{M}, \varepsilon) \in S$이므로 $\mathfrak{M} \models A$이다. $\mathfrak{M} \models A$이면 $\mathcal{Q}$와 $\mathcal{P}$를 만족하는 $\mathfrak{M}_0$으로서 $\operatorname{hin}_n(\mathfrak{M}_0, \varepsilon) = \operatorname{hin}_n(\mathfrak{M}, \varepsilon)$인 것이 있고, (2)에 의해 $\mathfrak{M}_0 \equiv_n \mathfrak{M}$이므로 (나)에 의해 $\mathfrak{M}$은 $\mathcal{P}$를 만족한다. 마지막 문장에서, 그런 문장 $A$가 있으면 $n = \operatorname{qr}(A)$에 대하여 (가)이므로 (나)인데, $\mathfrak{M}_n$과 $\mathfrak{M}_n'$이 (나)와 어긋난다.

**(6)** 특성 논리식의 항목의 (1)에 의해 $C$는 깊이가 $m + 1$ 이하인 $0$-논리식, 곧 문장이다. $\mathfrak{M} \cong \mathfrak{M}'$이면 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 (3)에 의해 $\mathfrak{M}' \models C$이다. 거꾸로 $\mathfrak{M}' \models C$이면 $\operatorname{hin}_{m+1}(\mathfrak{M}', \varepsilon) = C$이므로 (2)에 의해 $\emptyset \in \operatorname{EF}_{m+1}(\mathfrak{M}, \mathfrak{M}')$이고, 에렌포이히트–프라이세 게임의 (7)에 의해 $\mathfrak{M} \cong \mathfrak{M}'$이다.
:::

## 예시와 반례

:::example[첫째의 수를 문장으로 옮기기]
$\{1, 2\}$와 $\{1, 2, 3\}$의 보통 순서에서는 두 판이면 첫째가 이기게 둘 수 있습니다. $\{1, 2, 3\}$에서 $2$를 고르고, 둘째의 답의 앞이나 뒤 가운데 빈 쪽을 다음 판에 물으면 됩니다. 이 수순이 그대로 깊이 $2$인 문장
$$
\begin{aligned}
\exists x_1 \bigl(&\exists x_2\, x_2 \mathrel{\dot{<}} x_1 \\
&\land \exists x_2\, x_1 \mathrel{\dot{<}} x_2\bigr)
\end{aligned}
$$
입니다. $\{1, 2, 3\}$에서만 참입니다.
:::

:::example[빈 언어에서 짝수 개]
빈 언어의 구조는 정의역만으로 정해집니다. 원소가 $n$개인 구조와 $n + 1$개인 구조는 $\equiv_n$입니다. $i$판이 남았을 때 짝지은 원소가 $n - i$개 이하이면 어느 쪽에나 쓰지 않은 원소가 있기 때문입니다. 자연수 $n$마다 둘 가운데 하나만 원소가 짝수 개이므로, (5)에 의해 유한한 구조들 사이에서도 "원소가 짝수 개이다"는 빈 언어의 문장 하나로 말할 수 없습니다. $n = 0$이면 원소가 하나인 것과 둘인 것을 쓰면 됩니다.
:::

:::counterexample[언어가 무한하면 (3)의 역이 깨진다]
$L = \{R^1_i : i \in \mathbb{N}\}$이라 하고, $\mathfrak{M}$의 정의역은 $\mathbb{N}$의 유한 부분집합 $s$와 자연수 $j$의 순서쌍 $(s, j)$ 전체, $R^1_i$의 해석은 $i \in s$인 $(s, j)$ 전체라 합시다. $\mathfrak{M}'$은 여기에 모든 $R^1_i$를 만족시키는 원소 $p$ 하나를 더한 구조입니다.

$\mathfrak{M} \equiv \mathfrak{M}'$입니다. 문장에는 관계 기호가 유한 개만 나오므로 그 기호들로 된 유한한 언어 $L_0$만 보면 됩니다. $L_0$의 기호를 만족시키는 방법마다 그렇게 하는 원소가 양쪽에 모두 무한히 많으므로, 짝지은 유한 개를 피해 언제나 답할 수 있습니다. 그런데 $L$ 전체에서는 첫째가 $p$를 고르면 답이 없습니다. $\mathfrak{M}$의 원소는 유한 개의 $R^1_i$만 만족시키기 때문입니다. 곧 $\emptyset \notin \operatorname{EF}_1(\mathfrak{M}, \mathfrak{M}')$입니다. (2)와 (3)에서 $L$이 유한하다는 가정을 뺄 수 없습니다.
:::

:::counterexample[(6)은 무한한 구조로 넘어가지 않는다]
유리수의 순서와 실수의 순서는 초등 동치이지만([[countably-categorical-theory|가산 범주적 이론과 보트의 판정]]의 (4)) 동형이 아닙니다. 정의역이 무한하면 문장 하나는커녕 문장 전체로도 구조가 동형까지 정해지지 않을 수 있습니다.
:::

## 역사

그래프의 논리적 복잡도에 관한 해설(출처 항목 `pikhurko-verbitsky-logical-complexity`, p. 13)은 게임을 정식으로 들여온 사람이 에렌포이히트(Ehrenfeucht)이고, 그보다 앞서 프라이세(Fraïssé)가 부분 동형사상의 말로 사실상 같은 결과를 얻었다고 적습니다.

## 확인 질문

:::check[(1)의 증명에서 어휘에 항 기호가 있어도 되는 까닭은?]
항 기호가 하는 일은 모두 $n = 0$ 단계, 곧 원자 논리식의 참이 같다는 조건에 들어 있습니다. 부분 동형사상은 항 기호가 들어간 원자 논리식까지 지키는 것으로 정의했습니다. 귀납 단계는 $\exists$의 증인을 옮기는 일만 합니다.
:::

:::check[(5)에서 $\mathcal{Q}$가 모든 구조라는 조건이고 (나)가 어떤 $n$에서도 성립하지 않으면 $\mathcal{P}$를 문장들의 집합으로도 말할 수 없는가?]
그렇다고 할 수 없습니다. "정의역이 무한하다"는 문장 하나로는 말할 수 없지만 문장의 집합 $\Gamma_\infty$로는 말할 수 있습니다. (5)는 문장 하나에 관한 판정입니다.
:::

:::check[(4)의 $S$를 정할 때 구조 $\mathfrak{M}_0$과 열 $\vec{c}$를 $C$마다 하나씩 골라야 하는가?]
아닙니다. $S$는 "그런 구조와 열이 있다"는 조건으로 정한 $\mathrm{Hin}_{n,k}$의 부분집합입니다. 증명에서는 $C$ 하나에 대하여 그런 것이 있다는 사실만 씁니다.
:::
