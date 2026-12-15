---
title: 완전그래프의 변 채색수
title_en: Edge Chromatic Number of Complete Graphs
aliases: [완전그래프의 변 색칠, K_n 의 변 채색수, 라운드 로빈 일정, edge coloring of complete graphs, edge chromatic number of complete graphs, chromatic index of complete graphs, round-robin tournament]
kind: proposition
field: combinatorics
msc: ["05C15"]
level: undergrad
summary: 꼭짓점이 n개인 완전그래프의 변 채색수는 n이 3 이상의 홀수이면 n이고 n이 짝수이면 n − 1이다. 홀수일 때는 변 {i, j}에 i + j를 n으로 나눈 나머지에 1을 더한 색을 주고, 짝수일 때는 꼭짓점 n − 1개인 완전그래프를 그렇게 칠한 뒤 마지막 꼭짓점으로 가는 변에 그 끝에 빠진 색을 준다. 홀수일 때 n − 1색이 모자란 것은 한 색의 변이 완전 매칭이 되어야 하기 때문이다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, divisibility, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, greatest-common-divisor, congruence-cancellation, graph, degree-and-handshake-lemma, bounds-for-chromatic-number, matching-and-hall-theorem, edge-coloring]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.5 Coloring, 소절 Coloring Edges 의 Example 2.5.8 (source/sec_gt-coloring.ptx:645–695)과 뒤 문단 (696–699); 2.5 Additional Exercises 7 (source/exercises/gt-coloring.ptx:280–352)"
    checked: original
    note: "Example 2.5.8 은 여섯 명이 서로 한 번씩 체스를 두는 대회를 K_6 의 변 색칠로 바꾸고, 차수가 5 인 꼭짓점이 있으므로 χ′(K_6) ≥ 5 이며 5 색이면 충분하다고 적되 그 색칠은 독자에게 찾게 한다. 696–699 는 한 명이 빠져도 다섯 시간이 필요하다, 곧 χ′(K_5) 도 5 라고 적는다. 반례 'K₅ 와 K₆ 의 변 채색수'는 이 두 값이고, (3)의 색칠의 n = 6 경우가 출처가 찾게 한 색칠의 하나이다. Additional Exercises 7 의 첫 물음은 다섯 팀이 서로 한 번씩 경기하는 리그의 가장 짧은 일수를 묻는다(K_5 의 변 채색수). 출처는 일반 n 의 변 채색수를 진술하지 않고, 홀수와 짝수의 색칠 공식과 증명은 이 사이트가 적은 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(출처 주장 검색, 경계값). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 완전그래프 $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]]의 것이다. $k$-변 색칠, 올바른 변 색칠, 빠진 색, 변 채색수는 [[edge-coloring|변 색칠과 변 채색수]]의 것이고, 완전 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이다. 합동과 "$a$를 $N$으로 나눈 나머지"는 [[congruence-modulo-n|합동]]과 [[residues-modulo-n|나머지]]의 것이다. 곧 정수 $a$와 자연수 $N$에 대하여 $a$를 $N$으로 나눈 나머지는 $a \equiv r \pmod N$이고 $0 \le r \le N - 1$인 하나뿐인 정수 $r$이다.

$n$이 자연수이고 $K_n = (V, E)$, $V = \{1, \dots, n\}$이라 하자. 다음이 성립한다.

1. (차수) 모든 $v \in V$에서 $\deg_{K_n}(v) = n - 1$이고 $\Delta(K_n) = n - 1$이다. $n = 1$이면 $E = \emptyset$이고 $K_1$의 변 채색수는 $0$이다.
2. (홀수일 때) $n \ge 3$이 홀수라 하자. 변 $\{i, j\} \in E$에 $r + 1$을 대응시키는 함수 $c : E \to \{1, \dots, n\}$이 정해진다. 여기서 $r$은 $i + j$를 $n$으로 나눈 나머지이다. $c$는 $K_n$의 올바른 $n$-변 색칠이다. 모든 $v \in V$에서 ($2v$를 $n$으로 나눈 나머지) $+ 1$은 $c$에서 $v$에 빠진 색이다. $K_n$의 올바른 $(n - 1)$-변 색칠은 없고, $K_n$의 변 채색수는 $n$이다.
3. (짝수일 때) $n$이 짝수라 하고 $m = n - 1$로 두자. 변 $e \in E$에, $e = \{i, j\} \subseteq \{1, \dots, m\}$이면 ($i + j$를 $m$으로 나눈 나머지) $+ 1$을, $e = \{i, n\}$($1 \le i \le m$)이면 ($2i$를 $m$으로 나눈 나머지) $+ 1$을 대응시키는 함수 $d : E \to \{1, \dots, m\}$이 정해지고, $d$는 $K_n$의 올바른 $(n - 1)$-변 색칠이다. $K_n$의 변 채색수는 $n - 1$이다. $K_n$의 올바른 $(n - 1)$-변 색칠 $c$마다, $1 \le j \le n - 1$인 모든 정수 $j$에서 $c^{-1}(\{j\})$는 $K_n$의 완전 매칭이고 $n = 2\,|c^{-1}(\{j\})|$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 양의 약수에 관한 사실, [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합, 차, 곱이 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다는 아니라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and the complete graph $K_n$ are as in the entry on graphs, the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma, and the maximum degree $\Delta(G)$ is as in the entry on bounds for the chromatic number. $k$-edge-colorings, proper edge colorings, missing colors and the edge chromatic number are as in the entry on edge coloring and the edge chromatic number, and perfect matchings are as in the entry on matchings and Hall's theorem. Congruences and "the remainder of $a$ divided by $N$" are as in the entries on congruence and on residues; that is, for an integer $a$ and a natural number $N$, the remainder of $a$ divided by $N$ is the unique integer $r$ with $a \equiv r \pmod N$ and $0 \le r \le N - 1$.

Let $n$ be a natural number and $K_n = (V, E)$, $V = \{1, \dots, n\}$. Then the following hold.

1. (Degrees) $\deg_{K_n}(v) = n - 1$ for all $v \in V$, and $\Delta(K_n) = n - 1$. If $n = 1$, then $E = \emptyset$ and the edge chromatic number of $K_1$ is $0$.
2. (Odd $n$) Let $n \ge 3$ be odd. The function $c : E \to \{1, \dots, n\}$ assigning $r + 1$ to an edge $\{i, j\} \in E$, where $r$ is the remainder of $i + j$ divided by $n$, is well defined, and $c$ is a proper $n$-edge-coloring of $K_n$. For every $v \in V$, (the remainder of $2v$ divided by $n$) $+ 1$ is a missing color at $v$ in $c$. $K_n$ has no proper $(n - 1)$-edge-coloring, and the edge chromatic number of $K_n$ is $n$.
3. (Even $n$) Let $n$ be even and put $m = n - 1$. The function $d : E \to \{1, \dots, m\}$ assigning to an edge $e \in E$ the value (remainder of $i + j$ divided by $m$) $+ 1$ if $e = \{i, j\} \subseteq \{1, \dots, m\}$, and (remainder of $2i$ divided by $m$) $+ 1$ if $e = \{i, n\}$ ($1 \le i \le m$), is well defined, and $d$ is a proper $(n - 1)$-edge-coloring of $K_n$. The edge chromatic number of $K_n$ is $n - 1$. For every proper $(n - 1)$-edge-coloring $c$ of $K_n$ and every integer $j$ with $1 \le j \le n - 1$, the set $c^{-1}(\{j\})$ is a perfect matching of $K_n$ and $n = 2\,|c^{-1}(\{j\})|$.

In the proof we use, for the arithmetic and order of integers, (Z1) and the fact about positive divisors of the entry on prime numbers, and the arithmetic laws, (Z5)–(Z7), (L1)–(L3) of the statement of the well-ordering principle; that sums, differences and products of integers are integers and that every integer is even or odd but not both are the facts accepted in the entry on even and odd integers.
:::

## 직관

$n$명이 서로 한 번씩 경기를 치르는 리그(라운드 로빈)를 떠올려 봅시다. 한 사람이 하루에 한 경기만 치를 수 있다면, 필요한 가장 적은 날수가 $K_n$의 변 채색수입니다. 한 사람이 치를 경기가 $n - 1$개이므로 적어도 $n - 1$일이 필요합니다.

$n$이 짝수이면 날마다 모두가 짝을 지어 한 경기씩 치르면 되고, 실제로 $n - 1$일이면 됩니다. $n$이 $3$ 이상의 홀수이면 하루에 모두가 짝을 지을 수 없으므로 날마다 적어도 한 사람은 쉽니다. 그런데 $n - 1$일 안에 끝내려면 아무도 쉬는 날이 없어야 하므로 불가능하고, 하루가 더 필요합니다. 이것이 [[edge-coloring|변 색칠과 변 채색수]]의 (6)입니다.

홀수일 때 변 $\{i, j\}$에 $i + j$의 나머지로 색을 주는 것은 꼭짓점 $1, \dots, n$을 정$n$각형의 꼭짓점에 늘어놓고, 합이 같은 짝끼리 서로 평행한 변이 되도록 묶은 것입니다. 꼭짓점 $v$에서는 $v + v$와 같은 나머지를 내는 짝이 없으므로 그 색이 $v$에 빠집니다. 짝수일 때는 꼭짓점 $n - 1$개를 이렇게 칠한 뒤, 새 꼭짓점 $n$에서 $i$로 가는 변에 $i$에 빠져 있던 색을 줍니다.

## 증명

:::idea
(2)와 (3)의 색칠이 올바르다는 것은, 꼭짓점 $x$를 공유하는 두 변 $\{x, y\}$, $\{x, z\}$의 색이 같으면 합동에서 $x$를 지워 $y \equiv z$를 얻고, $y$, $z$가 $1$부터 법까지의 정수이므로 $y = z$라는 것이다. 짝수일 때 $n$으로 가는 두 변은 $2y \equiv 2z$이고, 법 $m$이 홀수이므로 $2$를 지운다. 홀수일 때의 하한은 [[edge-coloring|변 색칠과 변 채색수]]의 (6)이다.
:::

:::hint
"$y \equiv z \pmod N$이고 $1 \le y, z \le N$이면 $y = z$"를 먼저 보여 두면 세 경우에 모두 씁니다. $y - 1$과 $z - 1$은 둘 다 $0$ 이상 $N - 1$ 이하이고 서로 합동입니다.
:::

:::hint
$\gcd(2, m) = 1$은 $\gcd(2, m)$이 $2$의 양의 약수라 $1$이나 $2$이고, $2$이면 $m$이 짝수가 된다는 것으로 보입니다.
:::

:::proof
**(가) 보조 사실.** $N$이 자연수이고 $y$, $z$가 $1 \le y \le N$, $1 \le z \le N$이며 $y \equiv z \pmod N$인 정수이면 $y = z$이다. 실제로 [[congruence-arithmetic|합동의 연산]]의 (4)에 $1 \equiv 1 \pmod N$([[congruence-is-an-equivalence-relation|합동은 동치관계이다]])과 함께 쓰면 $y - 1 \equiv z - 1 \pmod N$이다. (Z7)에 의해 $0 \le y - 1 \le N - 1$이고 $0 \le z - 1 \le N - 1$이다. 정수 $y - 1$에 대하여 $r = y - 1$과 $r = z - 1$이 모두 "$y - 1 \equiv r \pmod N$이고 $0 \le r \le N - 1$"을 만족하므로(앞의 것은 합동의 반사성) [[residues-modulo-n|나머지]]의 (1)의 유일성에 의해 $y - 1 = z - 1$이고, (Z7)에 의해 $y = z$이다.

또 $a$를 $N$으로 나눈 나머지를 $r$이라 하면 $0 \le r \le N - 1$이므로 (Z7)에 의해 $1 \le r + 1 \le N$이다. 곧 (2), (3)의 $c$와 $d$의 값은 각각 $\{1, \dots, n\}$, $\{1, \dots, m\}$에 있다. 그리고 나머지의 (2)에 의해, 정수 $a$, $b$를 $N$으로 나눈 나머지가 같은 것은 정확히 $a \equiv b \pmod N$일 때이다.

**(1)의 증명.** [[graph|그래프]]의 (4)의 (iii)에 의해 모든 $v \in V$에서 $\Gamma_{K_n}(v) = V - \{v\}$이고, 그래프의 (2)의 (iv)에 의해 $V - \{v\}$는 원소를 $n - 1$개 가지므로, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 정의에 의해 $\deg_{K_n}(v) = n - 1$이다. [[bounds-for-chromatic-number|채색수의 어림]]의 정의에 의해 $\Delta(K_n)$은 어떤 꼭짓점의 차수이므로 $\Delta(K_n) = n - 1$이다. $n = 1$이면 그래프의 (3)에 의해 $K_1 = (\{1\}, \emptyset)$이고, [[edge-coloring|변 색칠과 변 채색수]]의 (5)에 의해 변 채색수는 $0$이다.

**함수가 정해진다는 것.** $e \in E$이면 $e$는 원소를 $2$개 갖는 $V$의 부분집합이다. $e = \{i, j\} = \{i', j'\}$이면 $i + j = i' + j'$임을 보이면 (2)의 $c$와 (3)의 앞 경우의 $d$가 정해진다. $i = i'$이면 그래프의 (1)의 (iii)에 의해 $j = j'$이다. $i \ne i'$이면 $i \in \{i', j'\}$이므로 $i = j'$이고, $i' \in \{i, j\}$, $i' \ne i$이므로 $i' = j$이다. 어느 경우든 $i + j = i' + j'$이다. (3)에서 $n \in e$이면 그래프의 (1)의 (ii)에 의해 $e - \{n\} = \{i\}$인 $i$가 하나뿐이고 $i \in V - \{n\} = \{1, \dots, m\}$이므로 $d(e)$가 정해진다. $n \notin e$이면 $e \subseteq \{1, \dots, m\}$이다.

**(2)의 증명.** *$c$는 올바르다.* $f, f' \in E$, $f \ne f'$이고 $x \in f \cap f'$이라 하자. 그래프의 (1)의 (ii)에 의해 $f = \{x, y\}$, $f' = \{x, z\}$이고 $y \ne x$, $z \ne x$이며, $f \ne f'$이므로 $y \ne z$이다. $c(f) = c(f')$이라 하자. 그러면 $x + y$와 $x + z$를 $n$으로 나눈 나머지가 같으므로 (가)에 의해 $x + y \equiv x + z \pmod n$이고, 합동의 연산의 (4)에 $x \equiv x \pmod n$과 함께 쓰면 $y \equiv z \pmod n$이다. $y, z \in \{1, \dots, n\}$이므로 (가)의 보조 사실에 의해 $y = z$가 되어 어긋난다. 따라서 $c(f) \ne c(f')$이다.

*빠진 색.* $v \in V$이고 $t = (2v$를 $n$으로 나눈 나머지$) + 1$이라 하자. $v$에 붙은 변 $\{v, w\}$($w \ne v$)의 색이 $t$이면 $v + w$와 $v + v$를 $n$으로 나눈 나머지가 같으므로, 위와 같이 $w \equiv v \pmod n$이고 $w = v$가 되어 어긋난다. 따라서 $t$는 $v$에 빠진 색이다.

*하한.* $K_n$의 올바른 $(n - 1)$-변 색칠이 있다고 하자. (1)에 의해 모든 꼭짓점의 차수가 $n - 1$이고, $n \ge 3$이므로 $n - 1 \ge 1$이다. 변 색칠과 변 채색수의 (6)에 의해 $|V| = n$은 짝수인데, $n$은 홀수이므로 [[even-and-odd]]의 사실에 어긋난다. 따라서 올바른 $(n - 1)$-변 색칠은 없다. 변 채색수가 $n - 1$ 이하라면 변 색칠과 변 채색수의 (2)에 의해 올바른 $(n - 1)$-변 색칠이 있어야 하므로, (Z5)에 의해 변 채색수는 $n - 1$보다 크고 (Z1)에 의해 $n$ 이상이다. $c$가 올바른 $n$-변 색칠이므로 그 항목의 (2)에 의해 변 채색수는 $n$ 이하이다. (L2)에 의해 변 채색수는 $n$이다.

**(3)의 증명.** $n$이 짝수이므로 $n \ne 1$이고([[even-and-odd]]: $1$은 홀수) $n \ge 2$, $m = n - 1 \ge 1$이다. $n = 2a$이면 $m = 2(a - 1) + 1$이므로 $m$은 홀수이다.

*$\gcd(2, m) = 1$.* $g = \gcd(2, m)$이라 하자. [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $g \ge 1$이고 $g$는 $2$의 양의 약수이므로 [[prime-number]]의 사실에 의해 $1 \le g \le 2$이며, (Z1)과 (Z5)에 의해 $g = 1$이거나 $g = 2$이다. $g = 2$이면 $2 \mid m$, 곧 $m = 2b$인 정수 $b$가 있어 $m$이 짝수가 되어 어긋난다. 따라서 $g = 1$이다.

*$d$는 올바르다.* $f, f' \in E$, $f \ne f'$이고 $x \in f \cap f'$이며 $d(f) = d(f')$이라 하자. 세 경우로 나눈다.

- $n \notin f$이고 $n \notin f'$. $f = \{x, y\}$, $f' = \{x, z\}$, $x, y, z \in \{1, \dots, m\}$, $y \ne z$이다. (2)의 증명과 같이 법 $m$에서 $x + y \equiv x + z$, $y \equiv z \pmod m$이고 (가)에 의해 $y = z$가 되어 어긋난다.
- $n \in f$이고 $n \in f'$. $f = \{y, n\}$, $f' = \{z, n\}$, $y, z \in \{1, \dots, m\}$이고 $f \ne f'$이므로 $y \ne z$이다. $d(f) = d(f')$이므로 $2y$와 $2z$를 $m$으로 나눈 나머지가 같고, (가)에 의해 $y \cdot 2 \equiv z \cdot 2 \pmod m$이다. $\gcd(2, m) = 1$이므로 [[congruence-cancellation|합동의 약분]]에 의해 $y \equiv z \pmod m$이고, (가)에 의해 $y = z$가 되어 어긋난다.
- 둘 가운데 하나만 $n$을 품는다. 대칭이므로 $n \notin f$, $n \in f'$이라 하자. $x \in f \subseteq \{1, \dots, m\}$이므로 $x \ne n$이고, 그래프의 (1)의 (ii)에 의해 $f' = \{x, n\}$, $f = \{x, y\}$이며 $y \ne x$, $y \in \{1, \dots, m\}$이다. $d(f) = d(f')$이므로 $x + y$와 $2x$를 $m$으로 나눈 나머지가 같고, (가)에 의해 $x + y \equiv x + x \pmod m$, 합동의 연산의 (4)에 의해 $y \equiv x \pmod m$이며, (가)에 의해 $y = x$가 되어 어긋난다.

따라서 $d$는 $K_n$의 올바른 $(n - 1)$-변 색칠이다.

*변 채색수.* 변 색칠과 변 채색수의 (2)에 의해 변 채색수는 $n - 1$ 이하이고, 그 항목의 (4)의 (i)과 (1)에 의해 $\Delta(K_n) = n - 1$ 이상이다. (L2)에 의해 변 채색수는 $n - 1$이다.

*완전 매칭.* $c$가 $K_n$의 올바른 $(n - 1)$-변 색칠이고 $1 \le j \le n - 1$이라 하자. (1)에 의해 모든 꼭짓점의 차수가 $n - 1$이므로 변 색칠과 변 채색수의 (6)에 의해 $c^{-1}(\{j\})$는 완전 매칭이고, 그 항목의 (3)의 (ii)에 의해 $n = |V| = 2\,|c^{-1}(\{j\})|$이다.
:::

## 예시와 반례

:::example[K₄ 를 세 색으로 칠하기]
$n = 4$, $m = 3$입니다. (3)의 $d$로 여섯 변의 색을 구하면 다음과 같습니다.

| 변 | 합 | 나머지 | 색 |
|---|---|---|---|
| $\{1, 2\}$ | $3$ | $0$ | $1$ |
| $\{1, 3\}$ | $4$ | $1$ | $2$ |
| $\{2, 3\}$ | $5$ | $2$ | $3$ |
| $\{1, 4\}$ | $2$ | $2$ | $3$ |
| $\{2, 4\}$ | $4$ | $1$ | $2$ |
| $\{3, 4\}$ | $6$ | $0$ | $1$ |

"합"은 $i + j$이고, $4$를 품는 변 $\{i, 4\}$에서는 $2i$입니다. "나머지"는 합을 $3$으로 나눈 나머지입니다. 색마다 변을 모으면 색 $1$은 $\{1, 2\}$, $\{3, 4\}$, 색 $2$는 $\{1, 3\}$, $\{2, 4\}$, 색 $3$은 $\{2, 3\}$, $\{1, 4\}$이고, (3)대로 모두 변이 $2$개인 완전 매칭입니다. 따라서 $K_4$의 변 채색수는 $3 = \Delta(K_4)$입니다.
:::

:::example[K₅ 의 색칠에서 빠진 색]
$n = 5$일 때 (2)의 $c$로 색마다 변을 모으면 다음과 같습니다.

| 색 | 변 |
|---|---|
| $1$ | $\{1, 4\}$, $\{2, 3\}$ |
| $2$ | $\{1, 5\}$, $\{2, 4\}$ |
| $3$ | $\{2, 5\}$, $\{3, 4\}$ |
| $4$ | $\{1, 2\}$, $\{3, 5\}$ |
| $5$ | $\{1, 3\}$, $\{4, 5\}$ |

색마다 변이 $2$개이고, 꼭짓점이 $5$개이므로 색마다 한 꼭짓점이 빠집니다. 꼭짓점 $v = 1, 2, 3, 4, 5$에 빠진 색은 차례로 $3, 5, 2, 4, 1$이고, 이것은 (2)의 ($2v$를 $5$로 나눈 나머지) $+ 1$과 같습니다. 예를 들어 꼭짓점 $1$에 붙은 변 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{1, 5\}$의 색은 $4, 5, 1, 2$이고 $3$이 빠졌습니다.
:::

:::counterexample[K₅ 와 K₆ 의 변 채색수]
꼭짓점을 하나 더한다고 변 채색수가 꼭 커지지는 않습니다. (2)에 의해 $K_5$의 변 채색수는 $5$이고, (3)에 의해 $K_6$의 변 채색수도 $6 - 1 = 5$입니다.

$n = 6$일 때 (3)의 $d$는 $\{1, \dots, 5\}$ 안의 변을 바로 위 예시의 $K_5$의 색칠 그대로 칠하고, 변 $\{i, 6\}$에는 $K_5$의 색칠에서 $i$에 빠진 색을 줍니다: $\{1, 6\}$에 $3$, $\{2, 6\}$에 $5$, $\{3, 6\}$에 $2$, $\{4, 6\}$에 $4$, $\{5, 6\}$에 $1$. 이제 색마다 변이 $3$개인 완전 매칭이 됩니다. 예를 들어 색 $1$의 변은 $\{1, 4\}$, $\{2, 3\}$, $\{5, 6\}$입니다.
:::

## 확인 질문

:::check[K₇ 의 변 채색수는?]
$7$입니다. $7$은 $3$ 이상의 홀수이므로 (2)에 의해 변 채색수는 $7$이고, 최대 차수 $6$보다 $1$ 큽니다.
:::

:::check[K₈ 을 일곱 색으로 올바르게 칠하면 색마다 변이 몇 개인가?]
$4$개입니다. (3)에 의해 그런 색칠의 색마다 변들은 완전 매칭이고 $8 = 2\,|c^{-1}(\{j\})|$이므로 $|c^{-1}(\{j\})| = 4$입니다. 변이 모두 $28$개이고 $7 \cdot 4 = 28$이므로 셈이 맞습니다.
:::
