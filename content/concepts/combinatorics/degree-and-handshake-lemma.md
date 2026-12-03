---
title: 차수와 악수 보조정리
title_en: Degree and the Handshake Lemma
aliases: [꼭짓점의 차수, 악수 정리, 차수의 합 공식, 홀수 차수 꼭짓점의 개수, degree of a vertex, handshake lemma, degree sum formula]
kind: theorem
field: combinatorics
msc: ["05C07"]
level: undergrad
summary: 그래프의 꼭짓점 v 의 차수는 v 에 붙은 변의 개수이고 v 의 이웃의 개수와 같다. 모든 꼭짓점의 차수를 더하면 변의 개수의 2배이고(악수 보조정리), 그래서 차수가 홀수인 꼭짓점은 짝수 개이다. 꼭짓점이 n 개인 그래프의 변의 개수의 2배는 n(n − 1) 이하이고, 등호는 완전그래프에서만 성립한다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, recursion-theorem, mathematical-induction, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, even-and-odd, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, double-counting, graph]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.1 Problems and Definitions, 소절 What is a Graph?, 차수의 문단 source/sec_gt-intro.ptx:1104–1117 과 1119–1123, Lemma 2.1.9 (Handshake Lemma, 1131–1147)와 뒤 문단 1149–1155, Example 2.1.10 (1169–1184), Example 2.1.11 (1190–1207), Proposition 2.1.12 (1214–1226), 용어집 Degree of a vertex (1508–1520); 1.5 Proofs about Discrete Structures, 소절 Proofs about Graphs, Definition 1.5.16 (source/sec_logic-structures.ptx:627–633), Example 1.5.17 (635–658), 문단 660–666, Proposition 1.5.18 (672–690); 2.1 Additional Exercises 의 1, 2, 6, 9, 11번 (source/exercises/gt-intro.ptx:6–40, 217–230, 341–435, 502–560); 2.1 Practice Problems 의 3, 4번 (source/practice/gt-intro.ptx:158–178, 180–195); 2.2 Trees, Additional Exercises 의 2번 (source/exercises/gt-trees.ptx:73–146)"
    checked: original
    note: "출처의 Definition 1.5.16 은 꼭짓점 v 의 차수를 v 를 원소로 갖는 변의 개수로 정의하고 d(v) 로 쓴다. 이 사이트는 거리 d 와 겹치지 않도록 deg_G(v) 로 쓴다. Lemma 2.1.9 는 '모든 그래프에서 꼭짓점의 차수의 합은 변의 개수의 2배'라고 진술하고 lemma 블록 안에 증명이 없으며, 앞 문단 1119–1123 이 '각 변이 두 꼭짓점의 차수에 하나씩 더해지므로'라고 설명하고 1149–1155 가 Σ d(v) = 2e 로 적는다. 1104–1117 은 K_n 의 꼭짓점마다 차수가 n − 1 이고 n(n − 1) 은 각 변을 두 번 센 것이라서 K_n 의 변은 n(n − 1)/2 개라고 설명한다. 이 사이트의 증명은 꼭짓점과 그것이 속한 변의 순서쌍 전체를 두 가지로 세는 것이고 출처의 설명과 같은 발상이다. (1)의 '차수 = 이웃의 개수'는 출처가 K_n 에서 '꼭짓점이 다른 n − 1 개의 꼭짓점과 인접하므로 차수가 n − 1'이라고 쓰는 데(1111–1113) 말없이 쓰인다. Proposition 1.5.18 과 Proposition 2.1.12 는 (3)의 (ii)와 같은 진술(차수가 홀수인 꼭짓점의 개수는 짝수)이다. 1.5절의 증명은 귀류법이고 '홀수를 홀수 개 더하면 홀수', '짝수끼리 더하면 짝수'를 괄호 안의 이유로 든다. 이 사이트는 그 사실을 (3)의 (i)로 진술해 원소의 개수에 대한 귀납법으로 증명한다. 1.5절 660–666 은 꼭짓점 15 개의 차수가 모두 3 인 그래프가 없다는 것을 15·3 = 45 의 절반이 정수가 아니라는 것으로 보이고, Example 2.1.11 은 9 명이 각자 7 명과 악수할 수 없다는 것을 같은 방법으로 보인다. 이것은 (4)의 둘째 문장과 같은 발상이다. Additional Exercises 2번(5 명이 각자 정확히 3 명과 친구일 수 있는가)과 9번의 넷째(꼭짓점 5 개, 차수가 모두 3)도 같다. 2.1절 Practice Problems 3번(차수가 모두 6 인 꼭짓점 8 개인 그래프의 변의 개수 등)과 4번(차수의 열 (8, 7, 7, 6, 6, 6, 5, 4, 4, 3) 인 그래프의 변의 개수)도 Example 2.1.10 처럼 차수의 합의 절반으로 변의 개수를 구하는 물음이다. (5)의 상한은 Additional Exercises 6번(꼭짓점 10 개인 그래프의 변의 최대 개수)과 같은 물음이고, Additional Exercises 1번(10 명이 서로 모두 악수하면 악수는 몇 번인가)은 (5)의 등호 경우인 K_10 의 변의 개수를 묻는 물음이다. 확인 질문 '꼭짓점이 6개이고 변이 15개인 그래프는 무엇인가?'도 이 물음과 같은 발상이다. 그 등호 경우의 한 방향(꼭짓점 5 개, 차수가 모두 4 이면 K_5)은 Additional Exercises 9번 셋째의 풀이에 있다. 확인 질문 '꼭짓점이 $n$개($n \\ge 2$)인 그래프에 차수가 $0$인 꼭짓점과 차수가 $n - 1$인 꼭짓점이 함께 있을 수 있는가?'는 Additional Exercises 11번의 넷째 물음(N(v) = ∅ 인 v 와 N[u] = V 인 다른 u 가 함께 있을 수 있는가)과 같은 물음이다. 반례 '차수가 3, 3, 1, 1 인 꼭짓점 넷'의 논법(차수가 n − 1 인 꼭짓점은 다른 모든 꼭짓점과 인접한다)은 2.2절 Additional Exercises 2번 둘째의 풀이와 같은 발상이다. 예시 '삼각형 하나에 꼭짓점 둘을 더한 그래프의 차수'는 Example 2.1.10 처럼 차수의 합으로 변의 개수를 확인하고, 그 그래프에서 꼭짓점 5 를 뺀 것은 1.5절 Example 1.5.17(source/sec_logic-structures.ptx:635–658, 꼭짓점마다 차수를 구하는 예)의 그래프와 같은 모양이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(동형의 성질이 출처에 명제로 없다는 메모를 원본 검색으로 대조). 자기 검토에서 틀린 부정 주장 2건과 경계 경우에서 틀리거나 모호한 설명 문장 6건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 붙은 변, 인접, 이웃 집합 $\Gamma_G(v)$, 완전그래프, $K_n$은 [[graph|그래프]]의 것이다. 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이고, 함수와 전단사는 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, [[real-number-arithmetic]]의 (K7)에 의해 정수는 실수이므로 정수를 값으로 갖는 함수를 그 합의 항으로 쓴다. 짝수와 홀수는 [[even-and-odd]]의 것이다.

**차수.** $G = (V, E)$가 그래프이고 $v \in V$라 하자. $v$에 붙은 변 전체의 집합 $\{e \in E : v \in e\}$는 유한집합 $E$([[graph|그래프]]의 (2)의 (iv))의 부분집합이므로 유한집합이다. 그 원소의 개수
$$
\deg_G(v) = \bigl|\{e \in E : v \in e\}\bigr|
$$
를 $v$의 $G$에서의 **차수**(degree)라 한다. 다항식의 차수 $\deg f$와 다른 것이므로 아래첨자 $G$를 늘 붙인다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이다.

1. (차수와 이웃) $v \in V$라 하자. $v$에 붙은 변 $e$에 $e - \{v\}$의 하나뿐인 원소([[graph|그래프]]의 (2)의 (iii))를 대응시키는 함수는 $\{e \in E : v \in e\}$에서 $\Gamma_G(v)$로의 전단사이고, 그 역은 $u \in \Gamma_G(v)$를 $\{v, u\}$로 보내는 함수이다. 따라서
   $$
   \begin{gathered}
   \deg_G(v) = |\Gamma_G(v)|, \\
   0 \le \deg_G(v) \le n - 1
   \end{gathered}
   $$
   이다.
2. (악수 보조정리) 꼭짓점의 차수를 모두 더하면 변의 개수의 $2$배이다.
   $$
   \sum_{v \in V} \deg_G(v) = 2|E|
   $$
   왼쪽은 $v$에서의 값이 $\deg_G(v)$인 함수 $V \to \mathbb{R}$의 합이다.
3. (홀수의 개수)
   - (i) $A$가 유한집합이고 $f : A \to \mathbb{Z}$가 함수이며 $O = \{x \in A : f(x)\text{는 홀수}\}$라 하자. 그러면 $\sum_{x \in A} f(x)$는 정수이고 $\sum_{x \in A} f(x) - |O|$는 짝수이다. 따라서 $\sum_{x \in A} f(x)$가 짝수인 것은 정확히 $|O|$가 짝수일 때이다.
   - (ii) 차수가 홀수인 $G$의 꼭짓점 전체의 집합은 원소를 짝수 개 갖는다.
4. (차수가 모두 같을 때) $k \ge 0$이 정수이고 모든 $v \in V$에서 $\deg_G(v) = k$이면 $n \cdot k = 2|E|$이다. 따라서 $n$과 $k$가 둘 다 홀수이면 꼭짓점이 $n$개이고 모든 꼭짓점의 차수가 $k$인 그래프는 없다.
5. (변의 개수의 상한) $2|E| \le n(n - 1)$이다. 등호 $2|E| = n(n - 1)$이 성립하는 것은 정확히 $G$가 $V$ 위의 완전그래프일 때이다. 특히 자연수 $n$에 대하여 $K_n$의 변 집합을 $E_n$이라 하면 $2|E_n| = n(n - 1)$이다.

증명과 예시에서 정수의 계산과 순서에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z7), (L2)를, 정수끼리의 합·차·곱이 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다인 정수는 없다는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. 정수의 순서와 실수의 순서가 같다는 것은 [[order-properties-of-reals]]의 (10)이다.
:::

:::english
Graphs, vertices, edges, incident edges, adjacency, the neighbourhood $\Gamma_G(v)$, complete graphs and $K_n$ are as in the entry on graphs. Finite sets and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements, and functions and bijections are as in the entries on functions and on injections, surjections and bijections. The sum $\sum_{x \in A}$ over a finite set is that of the entry on sums over finite sets; since integers are real numbers by (K7) of the entry on real-number arithmetic, we use integer-valued functions as terms of such sums. Even and odd integers are as in the entry on even and odd numbers.

**Degree.** Let $G = (V, E)$ be a graph and $v \in V$. The set $\{e \in E : v \in e\}$ of edges incident to $v$ is a subset of the finite set $E$ ((2)(iv) of the entry on graphs), hence a finite set. Its number of elements
$$
\deg_G(v) = \bigl|\{e \in E : v \in e\}\bigr|
$$
is called the **degree** of $v$ in $G$. It is different from the degree $\deg f$ of a polynomial, so we always write the subscript $G$.

The following hold. Below, $G = (V, E)$ is a graph and $n = |V|$.

1. (Degree and neighbours) Let $v \in V$. The function that sends an edge $e$ incident to $v$ to the only element of $e - \{v\}$ ((2)(iii) of the entry on graphs) is a bijection from $\{e \in E : v \in e\}$ to $\Gamma_G(v)$, and its inverse sends $u \in \Gamma_G(v)$ to $\{v, u\}$. Hence
   $$
   \begin{gathered}
   \deg_G(v) = |\Gamma_G(v)|, \\
   0 \le \deg_G(v) \le n - 1.
   \end{gathered}
   $$
2. (Handshake lemma) The sum of the degrees of all vertices is twice the number of edges:
   $$
   \sum_{v \in V} \deg_G(v) = 2|E|.
   $$
   The left-hand side is the sum of the function $V \to \mathbb{R}$ whose value at $v$ is $\deg_G(v)$.
3. (Number of odd values)
   - (i) Let $A$ be a finite set, $f : A \to \mathbb{Z}$ a function and $O = \{x \in A : f(x)\text{ is odd}\}$. Then $\sum_{x \in A} f(x)$ is an integer and $\sum_{x \in A} f(x) - |O|$ is even. Hence $\sum_{x \in A} f(x)$ is even exactly when $|O|$ is even.
   - (ii) The set of vertices of $G$ of odd degree has an even number of elements.
4. (Constant degree) If $k \ge 0$ is an integer and $\deg_G(v) = k$ for every $v \in V$, then $n \cdot k = 2|E|$. Hence, if $n$ and $k$ are both odd, there is no graph with $n$ vertices in which every vertex has degree $k$.
5. (Upper bound for the number of edges) $2|E| \le n(n - 1)$. Equality $2|E| = n(n - 1)$ holds exactly when $G$ is the complete graph on $V$. In particular, for a natural number $n$, if $E_n$ denotes the edge set of $K_n$, then $2|E_n| = n(n - 1)$.

In the proofs and examples we use, for the arithmetic and order of the integers, the accepted laws of integer arithmetic and (Z7), (L2) from the entry on the well-ordering principle, and the accepted facts that sums, differences and products of integers are integers and that every integer is even or odd but not both. That the order of the integers agrees with the order of the real numbers is (10) of the entry on order properties of the reals.
:::

## 직관

모임에서 사람들이 악수를 했다고 합시다. 사람이 꼭짓점이고 악수 한 번이 변입니다. 한 사람의 차수는 그 사람이 한 악수의 횟수입니다. 모든 사람에게 "몇 번 악수했습니까?"라고 물어 답을 더하면, 악수 한 번마다 그 악수를 한 두 사람이 한 번씩 세므로 합은 악수 횟수의 $2$배가 됩니다. 이것이 (2)입니다.

증명은 이 셈을 그대로 옮깁니다. "꼭짓점 $v$와 $v$가 속한 변 $e$"의 순서쌍 $(v, e)$ 전체를 [[double-counting|두 가지로 세기]]로 셉니다. $v$마다 묶으면 $v$의 차수를 더하게 되고, $e$마다 묶으면 변마다 꼭짓점이 꼭 $2$개이므로 $2$를 변의 개수만큼 더하게 됩니다.

합이 $2|E|$, 곧 짝수이므로 홀수인 항은 짝수 개여야 합니다. 홀수를 홀수 개 더하면 홀수가 되기 때문입니다. (3)의 (i)은 이 산수를 유한집합 위의 합에 대해 증명한 것이고, (3)의 (ii)가 그 결론입니다. 같은 이유로 꼭짓점의 개수와 공통의 차수가 둘 다 홀수인 그래프는 없습니다((4)).

## 증명

:::idea
(1)은 변의 다른 끝을 고르는 함수가 전단사라는 것이다. (2)는 $R = \{(v, e) \in V \times E : v \in e\}$에 [[double-counting|두 가지로 세기]]의 (3)을 쓴다. (3)의 (i)은 $|A|$에 대한 귀납법이고, (5)는 차수의 상한 $n - 1$을 더한 것이다.
:::

:::hint
(2)에서 $R$의 첫째 성분이 $v$인 원소들의 둘째 성분은 정확히 $v$에 붙은 변이고, 둘째 성분이 $e$인 원소들의 첫째 성분은 정확히 $e$의 원소입니다.
:::

:::hint
(3)의 (i)의 귀납 단계에서는 $A$의 원소 $a$를 하나 빼고, $f(a)$가 짝수인지 홀수인지에 따라 $O$가 바뀌는지 봅니다.
:::

:::hint
(5)의 등호에서는 $g(v) = (n - 1) - \deg_G(v)$로 두면 모든 $g(v) \ge 0$이고 그 합이 $n(n - 1) - 2|E|$입니다.
:::

:::proof
**(1)의 증명.** $I = \{e \in E : v \in e\}$로 두자. $e \in I$이면 [[graph|그래프]]의 (2)의 (iii)에 의해 $e - \{v\}$는 원소를 하나만 갖고 그 원소는 $\Gamma_G(v)$에 속한다. 이 하나뿐인 원소를 $o(e)$로 쓰면, $o(e)$는 $e$에서 이미 정해진 대상이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $e$에 $o(e)$를 대응시키는 함수 $o : I \to \Gamma_G(v)$가 있다. 그래프의 (2)의 (iii)에 의해 $e = \{v, o(e)\}$이다.

$o$는 단사이다. $o(e) = o(e')$이면 $e = \{v, o(e)\} = \{v, o(e')\} = e'$이기 때문이다. $o$는 전사이다. $u \in \Gamma_G(v)$이면 그래프의 (2)의 (iii)에 의해 $e = \{v, u\}$는 $I$의 원소이고, 그래프의 (2)의 (i)에 의해 $u \ne v$이므로 $e - \{v\} = \{u\}$, 곧 $o(e) = u$이다. 같은 계산이 $u$를 $\{v, u\}$로 보내는 함수가 $o$의 역이라는 것을 보인다($o(\{v, u\}) = u$이고 $\{v, o(e)\} = e$). $I$는 원소를 $\deg_G(v)$개 가지므로 [[finite-set]]의 (F4)에 의해 $\Gamma_G(v)$도 원소를 $\deg_G(v)$개 갖고, [[number-of-elements-is-unique]]에 의해 $|\Gamma_G(v)| = \deg_G(v)$이다. 원소의 개수는 $0$ 이상인 정수이고, 그래프의 (2)의 (iv)에 의해 $|\Gamma_G(v)| \le n - 1$이다.

**(2)의 증명.** $R = \{(v, e) \in V \times E : v \in e\}$로 두면 $R \subseteq V \times E$이다. [[double-counting|두 가지로 세기]]의 기호로 $v \in V$와 $e \in E$에 대하여
$$
\begin{aligned}
R_v &= \{y \in E : (v, y) \in R\} \\
&= \{y \in E : v \in y\}, \\
R^e &= \{x \in V : (x, e) \in R\} \\
&= \{x \in V : x \in e\}
\end{aligned}
$$
이다. 첫째 집합의 원소의 개수는 정의에 의해 $\deg_G(v)$이다. 그래프의 조건 (ii)에 의해 $e \subseteq V$이므로 둘째 집합은 $e$이고, 그래프의 조건 (iii)에 의해 원소를 $2$개 갖는다. $V$는 유한집합이고 그래프의 (2)의 (iv)에 의해 $E$도 유한집합이므로, 두 가지로 세기의 (3)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해
$$
\begin{aligned}
\sum_{v \in V} \deg_G(v) &= |R| \\
&= \sum_{e \in E} 2 = |E| \cdot 2
\end{aligned}
$$
이다. 이 계산의 수는 모두 정수이고 (K7)에 의해 $|E| \cdot 2 = 2|E|$이다.

**(3)의 (i)의 증명.** $0$ 이상인 정수 $m$마다 명제 $S_m$을 "원소를 $m$개 갖는 모든 집합 $A$와 모든 함수 $f : A \to \mathbb{Z}$에 대하여, $\sum_{x \in A} f(x)$는 정수이고 $\sum_{x \in A} f(x) - |O_f|$는 짝수이다"로 두자. 여기서 $O_f = \{x \in A : f(x)\text{는 홀수}\}$이고, 이것은 유한집합 $A$의 부분집합이므로 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1). 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]으로 보인다.

*기초 단계.* $A$가 원소를 $0$개 가지면 (F2)에 의해 $A = \emptyset$이고, 유한집합 위의 합의 (1)의 (ii)에 의해 합은 $0$이다. $O_f \subseteq \emptyset$이므로 $O_f = \emptyset$이고 $|O_f| = 0$이다. $0 - 0 = 0 = 2 \cdot 0$은 짝수이다.

*귀납 단계.* $k \ge 0$이고 $S_k$가 참이라 하자. $A$가 원소를 $k + 1$개 갖고 $f : A \to \mathbb{Z}$라 하자. 전단사 $h : \{1, \dots, k + 1\} \to A$가 있고 (F1)에 의해 $k + 1 \in \{1, \dots, k + 1\}$이므로 $a = h(k + 1)$은 $A$의 원소이다. $A' = A - \{a\}$로 두면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A'$은 원소를 $k$개 갖고, $A - A' = \{a\}$이다. 유한집합 위의 합의 (5)의 (ii)와 (1)의 (iii)에 의해
$$
\sum_{x \in A} f(x) = \sum_{x \in A'} f(x) + f(a)
$$
이다. $f$의 $A'$으로의 제한 $f|_{A'} : A' \to \mathbb{Z}$에 귀납 가정을 쓰면 $s = \sum_{x \in A'} f(x)$는 정수이고, $O' = \{x \in A' : f(x)\text{는 홀수}\}$로 두면 $s - |O'| = 2b$인 정수 $b$가 있다. $O'$은 $O_f$에서 $a$를 뺀 것, 곧 $O' = O_f - \{a\}$이다.

[[even-and-odd]]에서 받아들인 사실에 의해 $f(a)$는 짝수이거나 홀수이고 둘 다는 아니다. $f(a) = 2c$($c$는 정수)이면 $f(a)$는 홀수가 아니므로 $a \notin O_f$이고 $O_f = O'$이다. 그러면 합 $s + 2c$는 정수이고 $(s + 2c) - |O_f| = 2b + 2c = 2(b + c)$는 짝수이다. $f(a) = 2c + 1$이면 $a \in O_f$이므로 $O_f = O' \cup \{a\}$이고 $a \notin O'$이다. $O'$은 유한집합이므로 원소 하나를 더하거나 빼기의 (a)에 의해 $|O_f| = |O'| + 1$이다. 그러면 합 $s + 2c + 1$은 정수이고
$$
\begin{aligned}
&(s + 2c + 1) - (|O'| + 1) \\
&\quad = 2b + 2c = 2(b + c)
\end{aligned}
$$
는 짝수이다. 어느 경우든 $S_{k+1}$이 참이다.

따라서 모든 유한집합 $A$에서 $\sum_{x \in A} f(x) - |O| = 2b$인 정수 $b$가 있다. $|O| = 2c$이면 $\sum_{x \in A} f(x) = 2(b + c)$는 짝수이고, $\sum_{x \in A} f(x) = 2d$이면 $|O| = 2(d - b)$는 짝수이다.

**(3)의 (ii)의 증명.** $f(v) = \deg_G(v)$로 정한 함수 $f : V \to \mathbb{Z}$에 (i)을 쓴다. (2)에 의해 $\sum_{v \in V} f(v) = 2|E|$는 짝수이므로, 차수가 홀수인 꼭짓점 전체의 집합 $O$에 대하여 $|O|$는 짝수이다.

**(4)의 증명.** 유한집합 위의 합의 (4)의 (iv)와 (2)에 의해 $n \cdot k = \sum_{v \in V} \deg_G(v) = 2|E|$이다. $n = 2a + 1$, $k = 2b + 1$($a$, $b$는 정수)이면
$$
n \cdot k = 2(2ab + a + b) + 1
$$
은 홀수인데, $2|E|$는 짝수이다. 둘 다인 정수는 없으므로 그런 그래프는 없다.

**(5)의 증명.** (1)에 의해 모든 $v$에서 $\deg_G(v) \le n - 1$이므로, 유한집합 위의 합의 (4)의 (ii), (iv)와 (2)에 의해 실수로서 $2|E| \le n(n - 1)$이고, [[order-properties-of-reals]]의 (10)에 의해 정수로서도 그렇다.

$G$가 $V$ 위의 완전그래프이면 그래프의 (4)의 (iii)에 의해 모든 $v$에서 $\Gamma_G(v) = V - \{v\}$이고, 그래프의 (2)의 (iv)에 의해 이 집합은 원소를 $n - 1$개 가지므로 (1)에 의해 $\deg_G(v) = n - 1$이다. 유한집합 위의 합의 (4)의 (iv)와 (2)에 의해 $2|E| = n(n - 1)$이다.

거꾸로 $2|E| = n(n - 1)$이라 하자. $v \in V$에 $g(v) = (n - 1) - \deg_G(v)$를 대응시키는 함수 $g : V \to \mathbb{Z}$를 두면, (1)과 (Z7)에 의해 모든 $g(v) \ge 0$이고, 유한집합 위의 합의 (4)의 (i), (iv)와 (2)에 의해
$$
\sum_{v \in V} g(v) = n(n - 1) - 2|E| = 0
$$
이다. $v \in V$라 하자. 유한집합 위의 합의 (5)의 (iii)을 $\{v\} \subseteq V$에 쓰면($V - \{v\}$ 위에서 $g \ge 0$이다) 유한집합 위의 합의 (1)의 (iii)과 함께 실수로서 $g(v) \le 0$이고, (10)에 의해 정수로서도 그렇다. $0 \le g(v)$이므로 (L2)에 의해 $g(v) = 0$, 곧 $\deg_G(v) = n - 1$이다. 그래프의 (2)의 (iv)에 의해 $\Gamma_G(v) \subseteq V - \{v\}$이고 두 집합은 원소를 $n - 1$개씩 가지므로, [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $\Gamma_G(v) = V - \{v\}$이다. 모든 $v$에서 이렇므로 그래프의 (4)의 (iii)에 의해 $G$는 $V$ 위의 완전그래프이다.

$K_n$은 $\{1, \dots, n\}$ 위의 완전그래프이고 (F2)에 의해 $|\{1, \dots, n\}| = n$이므로 방금 것에서 $2|E_n| = n(n - 1)$이다.
:::

## 예시와 반례

:::example[삼각형 하나에 꼭짓점 둘을 더한 그래프의 차수]
$V = \{1, 2, 3, 4, 5\}$, $E = \{\{1, 2\}, \{2, 3\}, \{1, 3\}, \{3, 4\}\}$인 그래프 $G = (V, E)$를 봅시다. 이웃 집합은 정의대로 $\Gamma_G(1) = \{2, 3\}$, $\Gamma_G(2) = \{1, 3\}$, $\Gamma_G(3) = \{1, 2, 4\}$, $\Gamma_G(4) = \{3\}$, $\Gamma_G(5) = \emptyset$이므로 (1)에 의해
$$
\begin{aligned}
&\deg_G(1) = 2,\ \deg_G(2) = 2, \\
&\deg_G(3) = 3,\ \deg_G(4) = 1, \\
&\deg_G(5) = 0
\end{aligned}
$$
입니다. 꼭짓점 $3$에 붙은 변은 $\{2, 3\}$, $\{1, 3\}$, $\{3, 4\}$이고 (1)의 전단사는 이들을 각각 $2$, $1$, $4$로 보냅니다. 차수의 합은 $2 + 2 + 3 + 1 + 0 = 8 = 2 \cdot 4$로 변의 개수 $4$의 $2$배입니다((2)). 차수가 홀수인 꼭짓점은 $3$과 $4$의 둘로 짝수 개입니다((3)의 (ii)). 꼭짓점이 $5$개이므로 (5)에 의해 변은 $5 \cdot 4 = 20$의 절반인 $10$개 이하이고, $4 < 10$이므로 이 그래프는 완전그래프가 아닙니다.
:::

:::counterexample[차수가 3, 3, 1, 1 인 꼭짓점 넷]
(3)의 (ii)는 차수의 목록이 그래프에서 나오기 위한 필요조건일 뿐입니다. 꼭짓점이 $4$개이고 차수가 $3, 3, 1, 1$인 그래프를 찾는다고 합시다. 차수의 합은 $8$로 짝수이고 홀수인 차수는 넷으로 짝수 개이지만, 그런 그래프는 없습니다. 차수가 $3$인 두 꼭짓점 $a$, $b$는 (1)에 의해 이웃이 $3$개인데 [[graph|그래프]]의 (2)의 (iv)에 의해 이웃 집합은 원소를 $3$개 갖는 $V - \{a\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $\Gamma_G(a) = V - \{a\}$, $\Gamma_G(b) = V - \{b\}$입니다. 그러면 나머지 두 꼭짓점 $c$는 $a$와 $b$의 이웃이므로 그래프의 (2)의 (ii)에 의해 $a, b \in \Gamma_G(c)$이고 $\deg_G(c) \ge 2$여서 차수가 $1$일 수 없습니다.
:::

## 확인 질문

:::check[꼭짓점이 6개이고 변이 15개인 그래프는 무엇인가?]
꼭짓점 집합 위의 완전그래프입니다. $n = 6$이면 $n(n - 1) = 30 = 2 \cdot 15$이므로 (5)의 등호가 성립하고, (5)에 의해 그런 그래프는 완전그래프뿐입니다. 변이 $16$개인 그래프는 $2 \cdot 16 = 32 > 30$이어서 (5)에 의해 없습니다.
:::

:::check[꼭짓점이 $n$개($n \ge 2$)인 그래프에 차수가 $0$인 꼭짓점과 차수가 $n - 1$인 꼭짓점이 함께 있을 수 있는가?]
없습니다. $\deg_G(v) = n - 1$이면 (1)에 의해 $|\Gamma_G(v)| = n - 1$입니다. [[graph|그래프]]의 (2)의 (iv)에 의해 $\Gamma_G(v)$는 원소를 $n - 1$개 갖는 $V - \{v\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $\Gamma_G(v) = V - \{v\}$입니다. 차수가 $0$인 꼭짓점 $u$는 이웃이 없으므로 $u \ne v$이면 $u \in \Gamma_G(v)$와 [[graph|그래프]]의 (2)의 (ii)에서 $v \in \Gamma_G(u)$가 되어 어긋납니다. $u = v$이면 $0 = n - 1$인데 $n \ge 2$이므로 이것도 아닙니다.
:::
