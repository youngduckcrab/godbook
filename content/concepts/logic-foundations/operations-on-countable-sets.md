---
title: 가산집합의 부분집합·상·곱집합
title_en: Subsets, Images, and Products of Countable Sets
aliases: [가산집합의 연산, 가산집합의 곱, countable sets are closed under products, image of a countable set]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
summary: 가산집합의 부분집합과 함수에 의한 상이 가산이라는 것, 가산집합으로 가는 단사가 있으면 가산이라는 것, 두 가산집합의 곱집합과 유한 개의 가산집합에서 성분을 하나씩 고르는 함수 전체의 집합이 가산이라는 것, 두 가산집합의 합집합이 가산이라는 것을 선택 없이 증명한다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, inverse-function, image-and-preimage, mathematical-induction, prime-number, well-ordering-principle, finite-set, adding-or-removing-an-element, subset-of-finite-set, countably-infinite-set, natural-numbers-are-infinite, n-and-z-have-equal-cardinality, power-set-of-n-is-not-countably-infinite, real-function-space, pairing-of-natural-numbers, rationals-are-countable, countable-union-of-enumerated-sets, sum-over-a-finite-set]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, 소절 Random Variables and Sample Spaces 의 Definition 1.1 (p.18), 소절 Infinite Sample Spaces (p.28–29)
    checked: original
    note: "출처의 Definition 1.1(p.18)은 표본공간이 'either finite or countably infinite' 이면 확률변수가 이산이라고 하고, p.28–29 는 표본공간이 'countably infinite if the elements can be counted, i.e., can be put in one-to-one correspondence with the positive integers' 라고 적는다. 이 항목의 '가산'은 수학의 언어의 countably-infinite-set 의 뜻(유한이거나 가산 무한)으로, 출처의 'finite or countably infinite' 와 같은 범위이다. 이 항목의 (2)–(4)는 뒤 항목(확률변수의 값의 집합, 곱 확률공간)이 인용할 수 있게 가산집합의 성질을 진술한 것이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(기존 가산성 항목과의 겹침 확인). 자기 검토에서 공집합·발산 급수·m ≤ 0 에서 거짓이던 설명 문장 3건을 고쳤다."
added: 2026-12-02
---

:::statement
가산, 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 유한집합, $\{1, \dots, n\}$은 [[finite-set]]의 것이다. 함수, 단사, 전사, 전단사, 역함수, 상 $g(A)$는 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[image-and-preimage|상과 역상]]의 것이다. 짝짓기 함수 $\pi$와 $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다. 함수의 공역은 선언하기 나름이다([[function]]).

**성분을 고르는 함수의 집합.** $n$을 $0$ 이상인 정수, $X$를 집합이라 하고, $1 \le i \le n$인 정수 $i$마다 $X$의 부분집합 $A_i$가 정해져 있다고 하자. 함수 $g : \{1, \dots, n\} \to X$ 가운데 $1 \le i \le n$인 모든 $i$에서 $g(i) \in A_i$인 것 전체의 집합을 $\operatorname{Seq}(A_1, \dots, A_n)$으로 쓴다. 이 기호는 이 항목과 이산 확률 강의의 뒤 항목들에서 쓰는 이름이다.

다음이 성립한다.

1. (부분집합) $B$가 가산집합이고 $C \subseteq B$이면 $C$는 가산이다.
2. (상과 단사)
   - (i) $A$가 가산집합이고 $g : A \to B$가 함수이면 $g(A)$는 가산이다. 특히 $g$가 전사이면 $B$는 가산이다.
   - (ii) $A$가 가산집합이고 $g : B \to A$가 단사이면 $B$는 가산이다.
3. (곱집합) $A$와 $B$가 가산집합이면 $A \times B$는 가산이다.
4. (유한 개의 가산집합에서 성분을 고르는 함수) 위의 기호에서
   - (i) $n = 0$이면 $\operatorname{Seq}(A_1, \dots, A_n)$은 정의역이 공집합인 함수 하나만을 원소로 갖는다.
   - (ii) $1 \le i \le n + 1$인 $i$마다 $X$의 부분집합 $A_i$가 정해져 있으면, $h \in \operatorname{Seq}(A_1, \dots, A_n)$와 $a \in A_{n+1}$에 대하여 "$i \le n$이면 $h(i)$, $i = n + 1$이면 $a$"를 값으로 갖는 함수 $\{1, \dots, n + 1\} \to X$는 $\operatorname{Seq}(A_1, \dots, A_{n+1})$의 원소이고, $(h, a)$에 이 함수를 짝짓는 함수
     $$
     \begin{aligned}
     \Phi : {}&\operatorname{Seq}(A_1, \dots, A_n) \times A_{n+1} \\
     &\to \operatorname{Seq}(A_1, \dots, A_{n+1})
     \end{aligned}
     $$
     는 전단사이다.
   - (iii) $1 \le i \le n$인 모든 $i$에서 $A_i$가 가산이면 $\operatorname{Seq}(A_1, \dots, A_n)$은 가산이다. 특히 $C$가 가산집합이면 $\{1, \dots, n\}$에서 $C$로의 함수 전체의 집합은 가산이다.
5. (두 가산집합의 합집합) $B$, $C$가 집합 $X$의 가산 부분집합이면 $B \cup C$는 가산이다.
6. (자주 쓰는 가산집합) 유한집합은 가산이다. $\mathbb{N}$, $\mathbb{Z}$, $\{n \in \mathbb{Z} : 0 \le n\}$은 가산 무한이다.
:::

:::english
Countable and countably infinite are as in the entry on countably infinite sets; finite sets and $\{1, \dots, n\}$ as in the entry on finite sets. The pairing function $\pi$ and $\kappa_1$, $\kappa_2$ are as in the entry on the bijection between $\mathbb{N} \times \mathbb{N}$ and $\mathbb{N}$. The codomain of a function is a matter of declaration.

**Sets of functions choosing components.** Let $n \ge 0$ be an integer and $X$ a set, and suppose that for each integer $1 \le i \le n$ a subset $A_i$ of $X$ is given. Write $\operatorname{Seq}(A_1, \dots, A_n)$ for the set of all functions $g : \{1, \dots, n\} \to X$ with $g(i) \in A_i$ for all $1 \le i \le n$. This symbol is a name used in this entry and in later entries of the Discrete Probability course.

The following hold.

1. (Subsets) If $B$ is countable and $C \subseteq B$, then $C$ is countable.
2. (Images and injections)
   - (i) If $A$ is countable and $g : A \to B$ is a function, then $g(A)$ is countable. In particular, if $g$ is surjective, then $B$ is countable.
   - (ii) If $A$ is countable and $g : B \to A$ is injective, then $B$ is countable.
3. (Products) If $A$ and $B$ are countable, then $A \times B$ is countable.
4. (Functions choosing components from finitely many countable sets) In the notation above,
   - (i) if $n = 0$, then $\operatorname{Seq}(A_1, \dots, A_n)$ has exactly one element, the function with empty domain;
   - (ii) if subsets $A_i$ of $X$ are given for $1 \le i \le n + 1$, then for $h \in \operatorname{Seq}(A_1, \dots, A_n)$ and $a \in A_{n+1}$ the function $\{1, \dots, n + 1\} \to X$ with value $h(i)$ for $i \le n$ and $a$ at $i = n + 1$ belongs to $\operatorname{Seq}(A_1, \dots, A_{n+1})$, and the function
     $$
     \begin{aligned}
     \Phi : {}&\operatorname{Seq}(A_1, \dots, A_n) \times A_{n+1} \\
     &\to \operatorname{Seq}(A_1, \dots, A_{n+1})
     \end{aligned}
     $$
     assigning this function to $(h, a)$ is a bijection;
   - (iii) if $A_i$ is countable for all $1 \le i \le n$, then $\operatorname{Seq}(A_1, \dots, A_n)$ is countable. In particular, if $C$ is countable, the set of all functions from $\{1, \dots, n\}$ to $C$ is countable.
5. (Union of two countable sets) If $B$, $C$ are countable subsets of a set $X$, then $B \cup C$ is countable.
6. (Frequently used countable sets) Finite sets are countable. $\mathbb{N}$, $\mathbb{Z}$, and $\{n \in \mathbb{Z} : 0 \le n\}$ are countably infinite.
:::

## 직관

공집합이 아닌 가산집합은 원소에 자연수로 번호를 붙여 빠짐없이 부를 수 있는 집합입니다(같은 원소를 여러 번 불러도 되고, 유한집합도 포함합니다). 공집합도 유한집합이므로 가산입니다. 이 항목의 (2)와 (3)은 "번호를 붙이는 방법을 하나 만들면 된다"는 것으로 증명됩니다. 함수의 상은 원래 집합의 번호를 그대로 쓰면 되고, 곱집합은 두 번호의 쌍을 짝짓기 함수로 번호 하나로 바꾸면 됩니다.

여러 줄로 늘어선 극장 좌석에 견줄 수 있습니다. 줄 번호와 줄 안의 자리 번호가 있으면 좌석마다 두 번호의 쌍이 붙고, 짝짓기 함수 $\pi$는 그 쌍을 겹치지 않는 번호 하나로 바꾸어 모든 좌석을 한 줄로 부를 수 있게 합니다. 줄이 끝없이 많고 줄마다 자리가 끝없이 많아도 됩니다. 이 비유가 (3)과 맞는 까닭은, 좌석마다 쌍이 하나씩 정해져 있어 따로 무엇을 고를 필요가 없다는 것입니다.

증명에는 무엇을 골라야 하는 곳이 없습니다. 가산집합에서 자연수로부터 오는 전사가 있다는 것은 [[rationals-are-countable|유리수의 가산성]]의 (2)가 존재 명제로 주고, 증명은 그렇게 있는 전사 하나에 이름을 붙여 식으로 새 함수를 만듭니다. 성분이 $n$개인 함수의 집합 (4)는 $n$에 대한 귀납법으로 두 집합의 곱 (3)으로 줄입니다. 성분이 끝없이 많으면 이 귀납법이 끝나지 않고, 실제로 결론이 거짓일 수 있습니다(아래 반례).

## 증명

:::idea
가산집합에는 자연수로부터 오는 전사가 있고, 자연수로부터 오는 전사가 있는 집합은 가산이다. 그래서 새 집합마다 자연수로부터 오는 전사를 식으로 만들면 된다.
:::

:::hint
$g(A)$로 가는 전사는 $A$로 가는 전사 $s$에 $g$를 합성한 것이다. $A \times B$로 가는 전사는 $m$에서 $(s(\kappa_1(m)), t(\kappa_2(m)))$이다.
:::

:::hint
(4)의 (iii)은 $n$에 대한 귀납법이다. $\Phi$가 전사이므로 $\operatorname{Seq}(A_1, \dots, A_{n+1})$은 곱집합 $\operatorname{Seq}(A_1, \dots, A_n) \times A_{n+1}$의 상이다.
:::

:::proof
[[rationals-are-countable|유리수의 가산성]]의 번호를 "유리수의 (1)"처럼 쓴다. 유리수의 (1)의 (iv)는 "자연수로부터 오는 전사 $s : \mathbb{N} \to B$가 있으면 $B$는 가산이다"이고, 유리수의 (2)는 "공집합이 아닌 가산집합에는 자연수로부터 오는 전사가 있다"이다. 값으로 함수를 정할 때는 [[real-function-space]]의 (G)를 쓴다.

**1의 증명.** 유리수의 (3)이다.

**2의 증명.** (i) $A = \emptyset$이면 $g(A) = \emptyset$이고, [[finite-set]]의 (F2)에 의해 $\emptyset$은 유한집합이므로 가산이다. $A \ne \emptyset$이면 유리수의 (2)에 의해 전사 $s : \mathbb{N} \to A$가 있다. 그 하나를 $s$라 하고, $n$에서의 값이 $g(s(n))$인 함수 $t : \mathbb{N} \to g(A)$를 정한다($g(s(n)) \in g(A)$). $y \in g(A)$이면 상의 정의에 의해 $y = g(a)$인 $a \in A$가 있고, $s$가 전사이므로 $a = s(n)$인 $n$이 있어 $t(n) = y$이다. 그래서 $t$는 전사이고 유리수의 (1)의 (iv)에 의해 $g(A)$는 가산이다. $g$가 전사이면 $g(A) = B$이다.

(ii) $g(B) \subseteq A$이므로 (1)에 의해 $g(B)$는 가산이다. 공역을 $g(B)$로 선언한 함수 $g : B \to g(B)$는 단사이고 전사이므로 전단사이고, [[finite-set]]의 (F3)에 의해 역함수 $g^{-1} : g(B) \to B$는 전단사, 특히 전사이다. (i)을 $g^{-1}$에 쓰면 $B$는 가산이다.

**3의 증명.** $A = \emptyset$이거나 $B = \emptyset$이면 [[cartesian-product|곱집합]]의 정의에 의해 $A \times B = \emptyset$이므로 가산이다. 둘 다 공집합이 아니면 유리수의 (2)에 의해 전사 $s : \mathbb{N} \to A$와 $t : \mathbb{N} \to B$가 있다. $m$에서의 값이 $\bigl(s(\kappa_1(m)), t(\kappa_2(m))\bigr)$인 함수 $u : \mathbb{N} \to A \times B$를 정한다. $(a, b) \in A \times B$이면 $s(k) = a$인 자연수 $k$와 $t(l) = b$인 자연수 $l$이 있고, $m = \pi(k, l)$로 두면 [[pairing-of-natural-numbers]]의 (1)에 의해 $\kappa_1(m) = k$, $\kappa_2(m) = l$이므로 $u(m) = (a, b)$이다. 그래서 $u$는 전사이고 유리수의 (1)의 (iv)에 의해 $A \times B$는 가산이다.

**4의 증명.** (i) (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이다. $\emptyset$에서 $X$로의 함수는 $\emptyset \times X = \emptyset$의 부분집합이므로 $\emptyset$ 자신뿐이고, [[real-function-space]]의 (G)의 괄호 안 문장에 의해 $\emptyset$은 $\emptyset$에서 $X$로의 함수이다. 조건 "$1 \le i \le 0$인 모든 $i$에서 $g(i) \in A_i$"는 그런 $i$가 없으므로 참이다. 그래서 $\operatorname{Seq}(A_1, \dots, A_0) = \{\emptyset\}$이다.

(ii) (F1)에 의해 $\{1, \dots, n + 1\} = \{1, \dots, n\} \cup \{n + 1\}$이고 $n + 1 \notin \{1, \dots, n\}$이므로, $\{1, \dots, n + 1\}$의 원소는 "$i \le n$"과 "$i = n + 1$" 가운데 정확히 한 경우에 들고 위의 값으로 함수 $\Phi(h, a)$가 정해진다((G)). $i \le n$이면 $\Phi(h, a)(i) = h(i) \in A_i$이고 $\Phi(h, a)(n + 1) = a \in A_{n+1}$이므로 $\Phi(h, a) \in \operatorname{Seq}(A_1, \dots, A_{n+1})$이다. 단사: $\Phi(h, a) = \Phi(h', a')$이면 $n + 1$에서의 값으로 $a = a'$이고, $i \le n$에서의 값으로 $h(i) = h'(i)$이므로 [[function]]의 함수의 같음에 의해 $h = h'$이다. 순서쌍의 같음에 의해 $(h, a) = (h', a')$이다. 전사: $g \in \operatorname{Seq}(A_1, \dots, A_{n+1})$이면 $g$의 $\{1, \dots, n\}$으로의 제한 $h = g|_{\{1, \dots, n\}}$([[adding-or-removing-an-element]])은 $\operatorname{Seq}(A_1, \dots, A_n)$의 원소이고 $a = g(n + 1) \in A_{n+1}$이다. $\Phi(h, a)$와 $g$는 모든 점에서 값이 같으므로 $\Phi(h, a) = g$이다.

(iii) $n$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 "모든 집합 $X$와, $1 \le i \le n$에서 정해진 $X$의 가산 부분집합 $A_i$들에 대하여 $\operatorname{Seq}(A_1, \dots, A_n)$은 가산이다"를 보인다. $n = 0$이면 (i)에 의해 원소가 하나인 유한집합이므로 가산이다. $n$에서 성립한다고 하고 $1 \le i \le n + 1$에서 가산 부분집합 $A_i$가 정해져 있다고 하자. 처음 $n$개에 귀납 가정을 쓰면 $\operatorname{Seq}(A_1, \dots, A_n)$은 가산이고, (3)에 의해 $\operatorname{Seq}(A_1, \dots, A_n) \times A_{n+1}$은 가산이다. (ii)의 $\Phi$는 전사이므로 (2)의 (i)에 의해 $\operatorname{Seq}(A_1, \dots, A_{n+1})$은 가산이다. 마지막 문장은 $X = C$, 모든 $i$에서 $A_i = C$로 둔 경우이다.

**5의 증명.** [[countable-union-of-enumerated-sets|열거가 주어진 가산집합들의 합집합]]의 (3)의 마지막 문장이다.

**6의 증명.** 첫 문장은 [[countably-infinite-set|가산]]의 정의이다. $\mathbb{N}$에서 $\mathbb{N}$으로의 항등함수는 전단사이다. [[n-and-z-have-equal-cardinality]]의 $f : \mathbb{N} \to \mathbb{Z}$는 전단사이다. $j$에서의 값이 $j - 1$인 함수 $\mathbb{N} \to \{n \in \mathbb{Z} : 0 \le n\}$는 전단사이다($j - 1 = j' - 1$이면 $j = j'$이고, $0 \le n$이면 $n + 1$은 자연수이며 그 값이 $n$이다).
:::

## 예시와 반례

:::example[자연수 세 개의 열 전체]
$\{1, 2, 3\}$에서 $\mathbb{N}$으로의 함수, 곧 자연수 세 개를 차례로 늘어놓은 열 전체의 집합은 (6)에 의해 $\mathbb{N}$이 가산이므로 (4)의 (iii)에 의해 가산입니다. 같은 방식으로, 결과가 자연수인 실험을 세 번 하여 얻는 결과의 열 전체도 가산입니다. 실제로 번호를 붙이려면 (4)의 (ii)의 전단사로 $\operatorname{Seq}(\mathbb{N}, \mathbb{N}, \mathbb{N})$을 $(\operatorname{Seq}(\mathbb{N}, \mathbb{N}) \times \mathbb{N})$으로 옮기고, (3)의 증명의 전사를 두 번 쓰면 됩니다.
:::

:::example[유리수의 함숫값 전체]
$g : \mathbb{Q} \to \mathbb{R}$를 $g(q) = q^2$으로 정하면, [[rationals-are-countable|유리수의 가산성]]의 (5)에 의해 $\mathbb{Q}$가 가산이므로 (2)의 (i)에 의해 값의 집합 $g(\mathbb{Q}) = \{q^2 : q \in \mathbb{Q}\}$는 가산입니다. 이 집합은 $\mathbb{R}$의 부분집합이지만, 가산인 까닭은 $\mathbb{R}$이 아니라 정의역 $\mathbb{Q}$에서 옵니다. 또 (3)에 의해 $\mathbb{Q} \times \mathbb{Z}$도 가산입니다.
:::

:::counterexample[가산집합의 멱집합은 가산이 아닐 수 있다]
$\mathbb{N}$은 가산이지만 그 멱집합 $\mathscr{P}(\mathbb{N})$은 가산이 아닙니다. [[power-set-of-n-is-not-countably-infinite]]의 2에 의해 $\mathscr{P}(\mathbb{N})$은 가산 무한이 아닙니다. 유한집합도 아닙니다: $n$에서의 값이 $\{n\}$인 함수 $\mathbb{N} \to \mathscr{P}(\mathbb{N})$은 단사이므로, $\mathscr{P}(\mathbb{N})$이 유한이면 [[subset-of-finite-set]]의 1에 의해 그 상 $\{\{n\} : n \in \mathbb{N}\}$도 유한이고, (F3)과 (F4)에 의해 $\mathbb{N}$도 유한이 되어 [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 1과 어긋납니다. 이것은 (4)를 성분이 끝없이 많은 경우로 넓힐 수 없다는 것도 보여 줍니다. 부분집합 $S \subseteq \mathbb{N}$에 "$n \in S$이면 $1$, 아니면 $0$"을 값으로 갖는 함수 $\mathbb{N} \to \{0, 1\}$을 짝짓는 함수는 단사입니다(값이 $1$인 곳의 집합이 $S$이므로). 그래서 $\mathbb{N}$에서 $\{0, 1\}$로의 함수 전체가 가산이라면 (2)의 (ii)에 의해 $\mathscr{P}(\mathbb{N})$도 가산이 되어 모순입니다. 곧 $\{0, 1\}$을 끝없이 많이 곱한 집합은 가산이 아닙니다.
:::

## 확인 질문

:::check[$\{1, \dots, n\}$에서 $\{0, 1\}$로의 함수 전체의 집합은 가산인가? 원소의 개수가 유한인가?]
가산이고 유한입니다. $\{0, 1\}$은 유한집합이므로 (6)에 의해 가산이고 (4)의 (iii)에 의해 그 집합은 가산입니다. 유한이라는 것은 (4)의 (i)(ii)를 써서 $n$에 대한 귀납법으로 보일 수 있습니다: $\operatorname{Seq}(A_1, \dots, A_n)$의 원소가 유한 개이면 $\Phi$가 전단사이므로 다음 단계의 집합은 유한집합과 원소가 두 개인 집합의 곱집합과 짝지어지고, 유한집합의 곱집합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 유한입니다.
:::

:::check[$g : B \to A$가 전사이고 $A$가 가산이면 $B$는 가산인가?]
그렇지 않을 수 있습니다. $B = \mathscr{P}(\mathbb{N})$, $A = \{0\}$이고 $g$가 모든 원소를 $0$으로 보내면 $g$는 전사이고 $A$는 유한이지만, 위의 반례에 의해 $B$는 가산이 아닙니다. (2)의 (ii)는 $g$가 단사일 때만 말합니다.
:::
