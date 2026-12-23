---
title: 판데르바르던 정리
title_en: Van der Waerden's Theorem
aliases: [판 데르 바르던 정리, 반데르바르덴 정리, 판데르바르던 수, 등차수열, van der Waerden's theorem, van der Waerden number, arithmetic progression]
kind: theorem
field: combinatorics
msc: ["05D10", "11B25"]
level: undergrad
summary: 색의 개수 r 과 길이 k 가 주어지면, N 을 충분히 크게 잡을 때 1 부터 N 까지의 정수를 어떻게 r 색으로 칠해도 한 색인 길이 k 의 등차수열이 있다. 그런 가장 작은 N 을 판데르바르던 수 W(r, k) 라 한다. 헤일스–주잇 정리에서 이끌어 낸다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, prime-number, even-and-odd, real-number-arithmetic, sum-over-a-finite-set, number-of-functions, number-of-subsets-of-given-size, combinatorial-line, hales-jewett-theorem]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Arithmetic Combinatorics, source/s_kitchensink_arithmetic-combinatorics.ptx:6–7 (등차수열), 9–14 (정리)"
    checked: original
    note: "출처는 항이 정수인 증가하는 등차수열과 그 길이를 정의하고 (1)을 진술한다. 증명은 없고 16–18행에 'Material will be added here.' 라고만 적혀 있다. 출처의 진술은 r 과 t 에 대하여 수 n₀ 이 있어 n₀ 이상인 모든 n 에서 결론이 성립한다는 꼴이고, 이 사이트는 이것을 (1)과 (2)로 나누어 적었다."
  - ref: mathlib4-ramsey-and-extremal
    loc: "HalesJewett.lean:34–37 (머리말), 461–489 (exists_mono_homothetic_copy)"
    checked: original
    note: "(1)의 증명의 길이다. 출처는 헤일스–주잇 정리를 쓰고 점의 좌표를 더해 가환 모노이드의 유한 부분집합의 닮은 복사를 얻는다. 이 사이트는 알파벳을 0, 1, …, k − 1 로 잡아 정수의 구간 안에서 했고, 그래서 구간의 길이 (k − 1)n + 1 이 나온다. 출처 머리말 54–55행은 유한한 꼴의 판데르바르던 정리를 앞으로 할 일로 적고 있다."
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Van_der_Waerden/Van_der_Waerden.thy:14–27 (arith_prog), 134–159 (vdw), 173–185 (vdw_imp_pos), 916–941 (van_der_Waerden)"
    checked: original
    note: "다른 증명이다. 출처는 헤일스–주잇 정리를 거치지 않고 여러 방향의 등차수열에 대한 보조정리로 길이에 대한 귀납을 한다. 출처의 vdw k l n 은 색이 k 개, 길이가 l 이고, 정수가 n 개 이상 이어지는 모든 구간의 색칠에 대한 성질이다. 이 사이트의 (3)이 그 꼴에 해당한다. 색과 길이의 글자 순서가 이 사이트의 W(r, k) 와 같다(출처의 k 가 이 사이트의 r). 확인 질문 '증명이 주는 N과 W(r, k)'에서 쓰는 길이 2 의 경우는 출처의 vdw_2_right(240–286행)가 색 k 개, 수 k + 1 개로 증명하는 것이다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "1 Introduction, p.1"
    checked: original
    note: "역사 절의 근거이고, (5)의 진술에 해당하는 문장이 있다. 출처는 자연수를 유한 개의 색으로 칠하면 한 색의 수들이 아무리 긴 등차수열도 품는다고 적는다. 증명은 없다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이고, $r$-색칠과 색은 [[combinatorial-line|조합적 직선]]의 것이다. 정수의 최소 원소에 관한 것은 [[well-ordering-principle]]의 것이다.

**등차수열.** $k$, $d$가 자연수이고 $a$가 정수일 때, $k$개의 정수
$$
a,\ a + d,\ \dots,\ a + (k-1)d
$$
를 **첫 항**이 $a$, **공차**가 $d$, **길이**가 $k$인 **등차수열**(arithmetic progression)이라 한다. 이 $k$개의 정수를 그 **항**이라 한다. $d \ge 1$이므로 항들은 서로 다르다. 길이 $1$인 등차수열은 정수 하나이고 공차는 아무 자연수로 보아도 된다. $X \subseteq \mathbb{Z}$이고 $c$가 $X$의 $r$-색칠일 때, 모든 항이 $X$에 있고 모든 항의 색이 같은 등차수열을 ($c$에 대하여) **한 색**인 $X$의 등차수열이라 한다.

$r$, $k$가 자연수라 하자. 다음이 성립한다.

1. (판데르바르던 정리) 자연수 $N$이 있어, $\{1, \dots, N\}$의 모든 $r$-색칠에 대하여 한 색인 길이 $k$의 등차수열이 $\{1, \dots, N\}$에 있다.

정렬 원리에 의해 (1)의 성질을 갖는 자연수 $N$ 가운데 가장 작은 것이 있다. 이것을 **판데르바르던 수**(van der Waerden number)라 하고 $\operatorname{W}(r, k)$로 쓴다. 앞자리는 색의 개수, 뒷자리는 등차수열의 길이이다.

2. (수의 뜻) 자연수 $N$이 (1)의 성질을 갖는 것은 정확히 $N \ge \operatorname{W}(r, k)$일 때이다. 따라서 $\operatorname{W}(r, k) > N$인 것은 정확히 $\{1, \dots, N\}$의 $r$-색칠 가운데 한 색인 길이 $k$의 등차수열이 없는 것이 있을 때이다.
3. (다른 구간) $t$가 정수이고 $N \ge \operatorname{W}(r, k)$인 자연수이면, 이어진 정수의 집합 $\{t + 1, \dots, t + N\}$의 모든 $r$-색칠에 대하여 한 색인 길이 $k$의 등차수열이 그 집합에 있다.
4. (단조성) $\operatorname{W}(r, k) \ge k$이다. $r'$, $k'$이 $r \le r'$, $k \le k'$인 자연수이면 $\operatorname{W}(r, k) \le \operatorname{W}(r', k')$이다.
5. (자연수 전체의 색칠) $C$가 원소를 $r$개 갖는 집합이고 $c : \mathbb{N} \to C$가 함수이면, 어떤 색 $j \in C$가 있어 모든 자연수 $l$에 대하여 항이 모두 자연수이고 색이 모두 $j$인 길이 $l$의 등차수열이 있다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차와 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. [[real-number-arithmetic]]의 (K7)에 의해 정수를 실수로도 본다.
:::

:::english
Finite sets and $\{1, \dots, n\}$ are as in the entry on finite sets, and $r$-colorings and colors are as in the entry on combinatorial lines. Least elements of sets of integers are as in the entry on the well-ordering principle.

**Arithmetic progressions.** Let $k$, $d$ be natural numbers and $a$ an integer. The $k$ integers
$$
a,\ a + d,\ \dots,\ a + (k-1)d
$$
are called the **arithmetic progression** with **first term** $a$, **common difference** $d$ and **length** $k$. These $k$ integers are its **terms**. Since $d \ge 1$, the terms are distinct. An arithmetic progression of length $1$ is a single integer, and any natural number may be regarded as its common difference. If $X \subseteq \mathbb{Z}$ and $c$ is an $r$-coloring of $X$, an arithmetic progression all of whose terms lie in $X$ and have the same color is called a **monochromatic** arithmetic progression in $X$ (for $c$).

Let $r$, $k$ be natural numbers. The following hold.

1. (Van der Waerden's theorem) There is a natural number $N$ such that for every $r$-coloring of $\{1, \dots, N\}$ there is a monochromatic arithmetic progression of length $k$ in $\{1, \dots, N\}$.

By the well-ordering principle there is a least natural number $N$ with the property in (1). It is called the **van der Waerden number** and written $\operatorname{W}(r, k)$. The first entry is the number of colors and the second is the length of the progression.

2. (Meaning of the number) A natural number $N$ has the property in (1) exactly when $N \ge \operatorname{W}(r, k)$. Hence $\operatorname{W}(r, k) > N$ exactly when there is an $r$-coloring of $\{1, \dots, N\}$ without a monochromatic arithmetic progression of length $k$.
3. (Other intervals) If $t$ is an integer and $N \ge \operatorname{W}(r, k)$ is a natural number, then for every $r$-coloring of the set of consecutive integers $\{t + 1, \dots, t + N\}$ there is a monochromatic arithmetic progression of length $k$ in that set.
4. (Monotonicity) $\operatorname{W}(r, k) \ge k$. If $r'$, $k'$ are natural numbers with $r \le r'$ and $k \le k'$, then $\operatorname{W}(r, k) \le \operatorname{W}(r', k')$.
5. (Colorings of all natural numbers) If $C$ is a set with $r$ elements and $c : \mathbb{N} \to C$ is a function, then there is a color $j \in C$ such that for every natural number $l$ there is an arithmetic progression of length $l$ whose terms are all natural numbers of color $j$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7) from the entry on the well-ordering principle, and the accepted fact that sums, differences and products of integers are integers. By (K7) of the entry on the arithmetic of real numbers, integers are also regarded as real numbers.
:::

## 직관

벽에 같은 간격으로 박힌 못마다 빨강이나 파랑 리본을 하나씩 묶는다고 합시다. 같은 색 리본이 일정한 간격으로 $k$개 놓이는 일을 피하고 싶습니다. 짧은 벽에서는 피할 수 있지만, 이 정리에 따르면 벽이 충분히 길면 어떻게 묶어도 피할 수 없습니다. 간격이 얼마일지, 어느 색일지는 미리 말할 수 없습니다.

증명은 [[hales-jewett-theorem|헤일스–주잇 정리]]를 옮겨 적는 일입니다. 숫자 $0, 1, \dots, k-1$로 된 낱말 $w$에 그 숫자들의 합에 $1$을 더한 수를 대응시킵니다. 조합적 직선에서 움직이는 자리가 $d$개이면, 글자를 $0$에서 $1$, $2$, …로 하나씩 올릴 때마다 합은 꼭 $d$씩 커집니다. 그래서 직선은 공차 $d$인 등차수열로 옮겨집니다. 움직이는 자리가 적어도 하나라는 조건이 공차가 $0$이 아니라는 것을 보장합니다.

## 증명

:::idea
$A = \{0, 1, \dots, k-1\}$에 헤일스–주잇 정리를 써서 $n$을 얻고, 점 $w$를 $1 + w(1) + \cdots + w(n)$의 색으로 칠한다. 한 색인 조합적 직선은 공차가 움직이는 자리의 개수인 한 색 등차수열을 준다.
:::

:::hint
$A = \{0, 1, 2\}$, $n = 4$일 때 직선 $(2, \ast, 1, \ast)$ 위의 세 점의 좌표의 합을 구해 보세요.
:::

:::hint
(5)에서는 결론이 거짓이면 색마다 "그 색으로는 만들 수 없는 길이"가 있습니다. 그 길이들보다 긴 길이에 (1)을 써 보세요.
:::

:::proof
이 증명에서 "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을 뜻한다.

**(1)의 증명.** $A = \{0, 1, \dots, k-1\}$은 원소를 $k \ge 1$개 갖는 유한집합이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)). [[hales-jewett-theorem|헤일스–주잇 정리]]의 (1)을 $A$와 $r$에 써서 얻은 자연수를 $n$이라 하고 $T = \{1, \dots, n\}$, $N = (k-1)n + 1$로 두자. 점 $w \in A^{T}$에 대하여
$$
\sigma(w) = 1 + \sum_{i \in T} w(i)
$$
로 정한다. 값이 정수인 항의 합이므로 원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 $\sigma(w)$는 정수이고, 모든 $i$에서 $0 \le w(i) \le k - 1$이므로 합의 (4)의 (ii), (iv)에 의해 $1 \le \sigma(w) \le 1 + n(k-1) = N$이다.

$c$를 $\{1, \dots, N\}$의 $r$-색칠이라 하자. $w$를 $c(\sigma(w))$로 보내는 함수는 $A^T$의 $r$-색칠이므로, 이에 대하여 한 색인 조합적 직선 $L$이 있다. $L$의 움직이는 자리의 집합을 $I$라 하고 $d = |I|$로 두면 $I \ne \emptyset$이므로 $d \ge 1$이다. $x \in A$이면 $L(x)(i) - L(0)(i)$는 $i \in I$에서 $x$, $i \notin I$에서 $0$이므로, 합의 (4)의 (i), (5)의 (iii), (4)의 (iv)에 의해
$$
\begin{aligned}
&\sigma(L(x)) - \sigma(L(0)) \\
&\quad = \sum_{i \in T} \bigl(L(x)(i) - L(0)(i)\bigr) \\
&\quad = \sum_{i \in I} x = d\,x
\end{aligned}
$$
이다. $a = \sigma(L(0))$이라 하면 $x = 0, 1, \dots, k-1$에서 $\sigma(L(x)) = a + xd$이다. 이 $k$개의 수는 첫 항이 $a$, 공차가 $d$, 길이가 $k$인 등차수열의 항 전체이고, 모두 $\{1, \dots, N\}$에 있으며, $L$이 한 색이므로 $c$에서의 색이 모두 같다.

**(2)의 증명.** $N \ge \operatorname{W}(r, k)$이고 $c$가 $\{1, \dots, N\}$의 $r$-색칠이면, $c$를 $\{1, \dots, \operatorname{W}(r, k)\}$로 제한한 색칠에 대하여 한 색인 길이 $k$의 등차수열이 있고, 그것은 $c$에 대해서도 한 색이다. 따라서 $N$은 (1)의 성질을 갖는다. 거꾸로 $N$이 (1)의 성질을 가지면 최소 원소의 정의에 의해 $N \ge \operatorname{W}(r, k)$이다. 둘째 문장은 첫째 문장의 부정이다. $\operatorname{W}(r, k) > N$인 것은 정확히 $N$이 (1)의 성질을 갖지 않을 때이고((Z5)), 이것은 그 성질이 깨지는 $r$-색칠이 있다는 뜻이다.

**(3)의 증명.** $c$가 $\{t + 1, \dots, t + N\}$의 $r$-색칠이면 $x$를 $c(t + x)$로 보내는 함수는 $\{1, \dots, N\}$의 $r$-색칠이다. (2)에 의해 이 색칠에 대하여 한 색인 첫 항 $a$, 공차 $d$, 길이 $k$의 등차수열이 있고, 첫 항이 $t + a$이고 공차가 $d$인 길이 $k$의 등차수열이 $c$에 대하여 한 색이다.

**(4)의 증명.** $N = \operatorname{W}(r, k)$로 두자. $\{1, \dots, N\}$의 $r$-색칠이 있으므로(예를 들어 상수함수) $\{1, \dots, N\}$에 길이 $k$의 등차수열이 있다. 그 항은 서로 다른 $k$개의 수이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $k \le N$이다.

$N' = \operatorname{W}(r', k')$이라 하고 $N'$이 $r$과 $k$에 대하여 (1)의 성질을 가짐을 보이자. $c : \{1, \dots, N'\} \to C$가 $r$-색칠이라 하자. $r \le r'$이므로 [[number-of-elements-is-unique]]의 3에 의해 $C$에서 $\{1, \dots, r'\}$으로의 단사 $g$가 있고, $g \circ c$는 $r'$-색칠이다. 이에 대하여 한 색인 길이 $k'$의 등차수열이 있고, $g$가 단사이므로 그것은 $c$에 대해서도 한 색이다. 그 처음 $k$개의 항은 길이 $k$인 한 색 등차수열이다. (2)에 의해 $N' \ge \operatorname{W}(r, k)$이다.

**(5)의 증명.** 결론이 거짓이라 하자. 그러면 색 $j \in C$마다, 항이 자연수이고 색이 모두 $j$인 길이 $l$의 등차수열이 없는 자연수 $l$이 있다. 그런 $l$ 가운데 가장 작은 것을 $l_j$라 하자. 전단사 $h : \{1, \dots, r\} \to C$를 잡고 $K = \sum_{i \in \{1, \dots, r\}} l_{h(i)}$로 두면 $K$는 정수이고(원소의 개수가 정해진 부분집합의 개수의 (4)), 합의 (5)의 (iii)과 (1)의 (iii)에 의해 모든 $j \in C$에서 $K \ge l_j$이다. 특히 $K \ge 1$이다. (1)을 $r$과 길이 $K$에 쓰면, $c$를 알맞은 $\{1, \dots, N\}$으로 제한한 색칠에 대하여 한 색인 길이 $K$의 등차수열이 있다. 그 색을 $j$라 하면 처음 $l_j$개의 항은 색이 모두 $j$인 길이 $l_j$의 등차수열이므로 $l_j$의 선택과 어긋난다.
:::

## 예시와 반례

:::example[조합적 직선이 등차수열로 옮겨지는 모습]
$k = 3$, $n = 4$이고 직선이 $(2, \ast, 1, \ast)$이면 세 점은 $(2, 0, 1, 0)$, $(2, 1, 1, 1)$, $(2, 2, 1, 2)$입니다. 좌표의 합에 $1$을 더하면 $4$, $6$, $8$이고, 이것은 첫 항 $4$, 공차 $2$인 등차수열입니다. 움직이는 자리가 둘이어서 공차가 $2$입니다. 모든 점의 값은 $1$과 $2 \cdot 4 + 1 = 9$ 사이에 있습니다.
:::

:::example[두 가지 색칠에서 (5)의 색 찾기]
홀수를 색 $1$, 짝수를 색 $2$로 칠하면 두 색 모두 (5)의 $j$가 될 수 있습니다. 색 $1$에는 공차 $2$인 $1, 3, 5, \dots$가, 색 $2$에는 $2, 4, 6, \dots$이 있습니다. 한편 소수인 자연수를 색 $1$, 소수가 아닌 자연수를 색 $2$로 칠하면 짝수 $4, 6, 8, \dots$이 색 $2$이므로 $j = 2$로 잡을 수 있습니다. (5)는 어떤 색 하나가 있다고만 하므로, 색 $1$에 대해서는 아무것도 말하지 않습니다.
:::

:::counterexample[한 색인 끝없는 등차수열이 없는 두 색칠]
(5)는 길이마다 한 색인 등차수열이 있다고 할 뿐, 항이 끝없이 이어지는 $a, a + d, a + 2d, \dots$가 한 색일 수 있다고는 하지 않습니다. 자연수 $x$마다 $2^j \le x < 2^{j+1}$인 정수 $j \ge 0$이 하나 있습니다. $j$가 짝수이면 $x$를 색 $1$, 홀수이면 색 $2$로 칠합니다. 곧 $1$은 색 $1$, $2, 3$은 색 $2$, $4, 5, 6, 7$은 색 $1$, $8$부터 $15$까지는 색 $2$입니다.

자연수 $a$, $d$를 잡고, $2^j \ge a$이고 $2^j \ge d$인 아무 $j$를 생각합시다. $a + yd \ge 2^j$인 가장 작은 정수 $y \ge 0$에 대하여 $x = a + yd$라 하면, $y = 0$일 때는 $x = a = 2^j$이고 $y \ge 1$일 때는 $x - d < 2^j$이므로 $x < 2^j + d \le 2^{j+1}$입니다. 어느 경우에나 $2^j \le x < 2^{j+1}$입니다. $j$는 큰 짝수로도 큰 홀수로도 잡을 수 있으므로, 이 등차수열에는 두 색이 모두 나옵니다.
:::

## 역사

Conlon, Fox, Sudakov 의 개관은 자연수를 유한 개의 색으로 칠하면 한 색의 수들이 아무리 긴 등차수열도 품는다는 정리를 판데르바르던(van der Waerden)이 1927년에 증명했다고 적습니다(p.1).

## 확인 질문

:::check[$\{11, 12, \dots, 10 + \operatorname{W}(2, 5)\}$의 두 색칠]
이 집합을 두 색으로 칠하면 한 색인 길이 $5$의 등차수열이 반드시 있습니까? 그 공차가 $1$이라고 할 수 있습니까?

첫 물음의 답은 '있다'입니다. $t = 10$, $N = \operatorname{W}(2, 5)$로 (3)을 쓰면 됩니다. 공차가 $1$이라고는 할 수 없습니다. 홀수와 짝수를 서로 다른 색으로 칠하면 이어진 두 수의 색이 늘 달라 공차 $1$인 등차수열은 길이 $2$도 한 색이 되지 않습니다.
:::

:::check[증명이 주는 $N$과 $\operatorname{W}(r, k)$]
$k = 2$, $r = 3$일 때 $A = \{0, 1\}$이고 헤일스–주잇 정리의 $n$으로 $3$을 쓸 수 있습니다. 증명이 주는 $N$은 얼마이고, 이것은 $\operatorname{W}(3, 2)$보다 크거나 같습니까?

$N = (2 - 1) \cdot 3 + 1 = 4$입니다. $N$은 (1)의 성질을 가지므로 (2)에 의해 $\operatorname{W}(3, 2) \le 4$입니다. 실제로는 $1$, $2$, $3$을 서로 다른 색으로 칠하면 한 색인 길이 $2$의 등차수열이 없으므로 $\operatorname{W}(3, 2) > 3$이고, 따라서 $\operatorname{W}(3, 2) = 4$입니다.
:::
