---
title: 조합적 직선
title_en: Combinatorial Lines
aliases: [조합적 직선 위의 점, 움직이는 자리, 한 색 조합적 직선, r-색칠, combinatorial line, monochromatic combinatorial line, coloring]
kind: definition
field: combinatorics
msc: ["05D10"]
level: undergrad
summary: 유한집합 A 의 원소를 n 개 늘어놓은 열 가운데, 정해진 몇 자리를 한꺼번에 같은 원소로 바꾸어 얻는 |A| 개의 열을 조합적 직선이라 한다. 직선이 언제 하나로 정해지는지, 두 직선을 이어 붙이면 다시 직선이 된다는 것, 직선의 개수를 보인다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, recursion-theorem, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, image-of-finite-set, well-ordering-principle, even-and-odd, prime-power-divisors, sum-over-a-finite-set, number-of-functions]
sources:
  - ref: mathlib4-ramsey-and-extremal
    loc: "HalesJewett.lean:18–28 (머리말의 설명), 166–185 (Line), 190–196 (직선을 함수로 보기), 199–206 (Line.coe_injective), 208–210 (Line.IsMono), 241–244 (Line.diagonal), 286–305 (Line.map, vertical, horizontal, prod), 307–338 (그 값)"
    checked: original
    note: "출처는 직선을 자리마다 A 의 원소이거나 none 인 낱말 idxFun 으로 나타내고, none 인 자리가 적어도 하나 있을 것을 요구한다. 이 사이트는 none 인 자리의 집합 I 와 나머지 자리의 값 v 의 쌍으로 적었고, 직선을 그 쌍이 아니라 쌍이 정하는 함수로 정의했다. 출처의 직선은 낱말 자체이므로, 출처가 176행에 적는 대로 원소가 하나인 알파벳에서는 서로 다른 직선이 같은 함수를 줄 수 있다. 이 사이트의 정의에서는 그때 직선이 하나뿐이다((2)). (1)의 유일성은 출처의 coe_injective 이고, (3)은 diagonal, (4)는 map 을 포함함수에 쓴 것, (5)의 셋은 horizontal, vertical, prod 이다. 출처는 두 자리 집합의 서로소인 합 위에서 이어 붙이고, 이 사이트는 자리의 번호를 n 만큼 옮긴다. 출처는 알파벳이 공집합인 경우도 허락한다. 확인 질문 '표에서 뽑은 직선의 자리'의 꼴 (a, ∗, ∗, b, ∗) 는 출처 머리말 23행의 예 { (a, x, x, b, x) | x : α } 와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
집합, 부분집합, 합집합과 차집합, 함수와 그 같음, 공역의 선언, 역상, 단사, 전단사는 [[set]], [[subset]], [[set-operations|집합 연산]], [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 유한집합과 $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이며, $B^A$와 "길이 $n$인 열"은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $a^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

아래에서 $A$는 공집합이 아닌 유한집합이고 $n$은 자연수이다. $A$의 원소의 길이 $n$인 열, 곧 $A^{\{1, \dots, n\}}$의 원소를 이 집합의 **점**이라고도 부르고, 점 $u$의 $i$에서의 값 $u(i)$를 $u$의 $i$번째 **좌표**라 한다.

**조합적 직선.** $I$가 $\{1, \dots, n\}$의 공집합이 아닌 부분집합이고 $v : \{1, \dots, n\} - I \to A$가 함수라 하자. $a \in A$에 점
$$
L_{I,v}(a)(i) =
\begin{cases}
a & (i \in I) \\
v(i) & (i \notin I)
\end{cases}
$$
을 대응시키는 함수 $L_{I,v} : A \to A^{\{1, \dots, n\}}$을 생각한다. 이런 꼴의 함수를 $A^{\{1, \dots, n\}}$의 **조합적 직선**(combinatorial line)이라 한다. $I$를 이 직선의 **움직이는 자리**의 집합, $v$를 **고정된 자리의 값**이라 하고, $a \in A$에서의 값 $L_{I,v}(a)$들을 직선 위의 점이라 한다. $I = \{1, \dots, n\}$이면 고정된 자리가 없고 $v$는 정의역이 공집합인 함수이다.

**색칠.** $X$가 집합이고 $r$이 자연수이며 $C$가 원소를 $r$개 갖는 집합일 때, 함수 $c : X \to C$를 $X$의 **$r$-색칠**($r$-coloring)이라 하고 $c(x)$를 $x$의 **색**이라 한다. $C$의 색이 모두 쓰일 필요는 없다. $c$가 $A^{\{1, \dots, n\}}$의 $r$-색칠이고 $L$이 $A^{\{1, \dots, n\}}$의 조합적 직선일 때, $L$이 ($c$에 대하여) **한 색**(monochromatic)이라는 것은 모든 $a, b \in A$에서 $c(L(a)) = c(L(b))$라는 것이다.

다음이 성립한다. 아래에서 $m$은 자연수이다.

1. (직선이 정하는 것) $|A| \ge 2$이면 모든 조합적 직선 $L_{I,v}$는 단사이고, 따라서 그 위에는 서로 다른 점이 $|A|$개 있다. 또 이때 $L_{I,v} = L_{I',v'}$이면 $I = I'$이고 $v = v'$이다.
2. (원소가 하나인 경우) $A = \{a\}$이면 $A^{\{1, \dots, n\}}$의 점은 모든 좌표가 $a$인 것 하나뿐이고, $A^{\{1, \dots, n\}}$의 조합적 직선도 $a$를 그 점으로 보내는 함수 하나뿐이다.
3. (대각선) $a \in A$를 모든 좌표가 $a$인 점으로 보내는 함수는 $A^{\{1, \dots, n\}}$의 조합적 직선이다.
4. (알파벳을 넓히기) $A'$이 $A \subseteq A'$인 유한집합이고 $L = L_{I,v}$가 $A^{\{1, \dots, n\}}$의 조합적 직선이면, $v$의 공역을 $A'$으로 선언해 만든 $A'^{\{1, \dots, n\}}$의 조합적 직선 $L'$은 모든 $a \in A$에서 $L'(a) = L(a)$를 만족한다. 여기서 $A^{\{1, \dots, n\}} \subseteq A'^{\{1, \dots, n\}}$으로 본다.
5. (이어 붙이기) $u \in A^{\{1, \dots, n\}}$, $w \in A^{\{1, \dots, m\}}$에 대하여 점 $u \frown w \in A^{\{1, \dots, n+m\}}$을
   $$
   \begin{aligned}
   (u \frown w)(i) &= u(i) \\
   &\quad (1 \le i \le n), \\
   (u \frown w)(i) &= w(i - n) \\
   &\quad (n < i \le n + m)
   \end{aligned}
   $$
   으로 정한다. 두 열을 차례로 이어 붙인 열이다. $L$이 $A^{\{1, \dots, n\}}$의, $M$이 $A^{\{1, \dots, m\}}$의 조합적 직선이면, $a \in A$를 각각
   $$
   \begin{gathered}
   L(a) \frown w, \qquad u \frown M(a), \\
   L(a) \frown M(a)
   \end{gathered}
   $$
   로 보내는 세 함수는 모두 $A^{\{1, \dots, n+m\}}$의 조합적 직선이다.
6. (개수) $|A| = q \ge 2$이면 $A^{\{1, \dots, n\}}$의 조합적 직선은 정확히 $(q + 1)^n - q^n$개 있다.

증명에서 정수의 계산과 순서에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, unions and differences, functions and their equality, the declaration of a codomain, preimages, injections and bijections are as in the corresponding entries. Finite sets and $\{1, \dots, n\}$ are as in the entry on finite sets, the number of elements $|A|$ is as in the entry on its uniqueness, and $B^A$ and "sequence of length $n$" are as in the entry on the number of functions. Powers $a^k$ of integers for integers $k \ge 0$ are as in the entry on divisors of prime powers.

Below, $A$ is a nonempty finite set and $n$ is a natural number. A sequence of length $n$ of elements of $A$, that is, an element of $A^{\{1, \dots, n\}}$, is also called a **point** of this set, and the value $u(i)$ of a point $u$ at $i$ is called its $i$-th **coordinate**.

**Combinatorial lines.** Let $I$ be a nonempty subset of $\{1, \dots, n\}$ and let $v : \{1, \dots, n\} - I \to A$ be a function. Consider the function $L_{I,v} : A \to A^{\{1, \dots, n\}}$ that assigns to $a \in A$ the point
$$
L_{I,v}(a)(i) =
\begin{cases}
a & (i \in I) \\
v(i) & (i \notin I).
\end{cases}
$$
A function of this form is called a **combinatorial line** in $A^{\{1, \dots, n\}}$. We call $I$ the set of **moving places** of the line and $v$ its **values at the fixed places**, and the values $L_{I,v}(a)$ for $a \in A$ are called the points on the line. If $I = \{1, \dots, n\}$, there are no fixed places and $v$ is the function with empty domain.

**Colorings.** Let $X$ be a set, $r$ a natural number and $C$ a set with $r$ elements. A function $c : X \to C$ is called an **$r$-coloring** of $X$, and $c(x)$ is called the **color** of $x$. Not every color in $C$ need be used. If $c$ is an $r$-coloring of $A^{\{1, \dots, n\}}$ and $L$ is a combinatorial line in $A^{\{1, \dots, n\}}$, then $L$ is **monochromatic** (for $c$) when $c(L(a)) = c(L(b))$ for all $a, b \in A$.

The following hold. Below, $m$ is a natural number.

1. (What a line determines) If $|A| \ge 2$, then every combinatorial line $L_{I,v}$ is injective, so there are $|A|$ distinct points on it. Moreover, in this case $L_{I,v} = L_{I',v'}$ implies $I = I'$ and $v = v'$.
2. (One letter) If $A = \{a\}$, then the only point of $A^{\{1, \dots, n\}}$ is the one all of whose coordinates are $a$, and the only combinatorial line in $A^{\{1, \dots, n\}}$ is the function sending $a$ to that point.
3. (The diagonal) The function sending $a \in A$ to the point all of whose coordinates are $a$ is a combinatorial line in $A^{\{1, \dots, n\}}$.
4. (Enlarging the alphabet) Let $A'$ be a finite set with $A \subseteq A'$ and let $L = L_{I,v}$ be a combinatorial line in $A^{\{1, \dots, n\}}$. The combinatorial line $L'$ in $A'^{\{1, \dots, n\}}$ obtained by declaring the codomain of $v$ to be $A'$ satisfies $L'(a) = L(a)$ for all $a \in A$. Here we regard $A^{\{1, \dots, n\}} \subseteq A'^{\{1, \dots, n\}}$.
5. (Concatenation) For $u \in A^{\{1, \dots, n\}}$ and $w \in A^{\{1, \dots, m\}}$, define the point $u \frown w \in A^{\{1, \dots, n+m\}}$ by
   $$
   \begin{aligned}
   (u \frown w)(i) &= u(i) \\
   &\quad (1 \le i \le n), \\
   (u \frown w)(i) &= w(i - n) \\
   &\quad (n < i \le n + m).
   \end{aligned}
   $$
   This is the sequence obtained by writing $w$ after $u$. If $L$ is a combinatorial line in $A^{\{1, \dots, n\}}$ and $M$ is one in $A^{\{1, \dots, m\}}$, then the three functions sending $a \in A$ to
   $$
   \begin{gathered}
   L(a) \frown w, \qquad u \frown M(a), \\
   L(a) \frown M(a)
   \end{gathered}
   $$
   respectively are all combinatorial lines in $A^{\{1, \dots, n+m\}}$.
6. (Their number) If $|A| = q \ge 2$, then there are exactly $(q + 1)^n - q^n$ combinatorial lines in $A^{\{1, \dots, n\}}$.

In the proofs we use the accepted laws of integer arithmetic and (Z5)–(Z7) from the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

자물쇠 번호를 맞추는 다이얼이 $n$개 나란히 있다고 합시다. 다이얼 몇 개는 정해 둔 글자에 묶어 두고, 나머지 다이얼은 서로 묶어서 한꺼번에 같은 글자로만 돌아가게 합니다. 묶인 다이얼을 $A$의 글자마다 한 번씩 맞추면 $|A|$개의 번호가 차례로 나타나는데, 이것이 조합적 직선입니다. 적어도 한 개는 움직여야 하므로 $I \ne \emptyset$을 요구합니다.

움직이는 자리에 $\ast$를 적으면 직선을 한 줄로 적을 수 있습니다. 예를 들어 $A = \{1, 2, 3\}$일 때 $(2, \ast, 1, \ast)$는 세 점 $(2, 1, 1, 1)$, $(2, 2, 1, 2)$, $(2, 3, 1, 3)$을 지나는 직선입니다. $\ast$는 적는 방법일 뿐이고 정의에는 쓰이지 않습니다.

$A = \{0, 1, \dots, k-1\}$이면 이 이름이 보통의 직선과 이어집니다. 움직이는 자리에서 $a$가 $1$만큼 커질 때 점은 늘 같은 방향으로, 곧 $I$의 자리에서만 $1$만큼 움직입니다. 다만 조합적 직선에서는 움직이는 좌표가 모두 같은 값이어야 하므로, 보통의 직선 가운데 일부만 조합적 직선입니다.

두 직선을 이어 붙인 $L(a) \frown M(a)$가 다시 직선이라는 (5)는 묶인 다이얼 두 뭉치를 한 뭉치로 묶는 일입니다. 두 뭉치에 같은 $a$를 넣는다는 것이 중요합니다. 헤일스–주잇 정리의 증명은 이 사실로 짧은 직선에서 긴 직선을 만듭니다.

## 증명

:::idea
(1)은 서로 다른 두 원소 $a$, $b$를 넣었을 때 값이 달라지는 자리가 바로 움직이는 자리라는 데서 나온다. (5)는 이어 붙인 뒤의 움직이는 자리와 고정된 자리를 적으면 된다. (6)은 움직이는 자리에 새 글자 하나를 적은 낱말을 센다.
:::

:::hint
(1)에서 $a \ne b$이면 $L_{I,v}(a)(i) \ne L_{I,v}(b)(i)$인 자리 $i$는 어떤 것들일까요?
:::

:::hint
(6)에서 $A$의 글자를 $1, \dots, q$로 옮기고 움직이는 자리에 $0$을 적어 보세요. $0$이 한 번도 나오지 않는 낱말만 직선을 주지 않습니다.
:::

:::proof
$L_{I,v}(a)$와 $L_{I,v}$, $u \frown w$가 함수로 정해지는 것은 [[recursion-theorem|재귀 정리]]의 (1)에 의해서이다. $n < i \le n + m$이면 (Z7)에 의해 $0 < i - n \le m$이고 $i - n$은 $\{1, \dots, m\}$의 원소이므로 $w(i - n)$이 정해진다.

**(1)의 증명.** $a$, $b$가 $A$의 서로 다른 원소라 하자. $i \in I$이면 $L_{I,v}(a)(i) = a \ne b = L_{I,v}(b)(i)$이고, $i \notin I$이면 두 값은 모두 $v(i)$이다. $I \ne \emptyset$이므로 $L_{I,v}(a) \ne L_{I,v}(b)$이다. 따라서 $L_{I,v}$는 단사이고, [[image-of-finite-set|유한집합의 상]]의 2에 의해 $L_{I,v}(A)$는 원소를 $|A|$개 갖는다. 또
$$
I = \{i : L_{I,v}(a)(i) \ne L_{I,v}(b)(i)\}
$$
이다($i$는 $\{1, \dots, n\}$의 원소). $|A| \ge 2$이므로 서로 다른 $a, b \in A$가 있다. $L_{I,v} = L_{I',v'}$이면 이 등식에 의해 $I = I'$이고, $i \notin I$에서 $v(i) = L_{I,v}(a)(i) = L_{I',v'}(a)(i) = v'(i)$이므로 $v = v'$이다.

**(2)의 증명.** 값이 $A = \{a\}$에 있는 함수는 모든 곳에서 값이 $a$이므로 $A^{\{1, \dots, n\}}$의 원소는 하나뿐이다. 정의역이 $\{a\}$이고 값이 이 한 점인 함수도 하나뿐이고, (3)에 의해 그것은 조합적 직선이다.

**(3)의 증명.** $n \ge 1$이므로 $\{1, \dots, n\} \ne \emptyset$이다. $I = \{1, \dots, n\}$과 정의역이 공집합인 함수 $v$에 대한 $L_{I,v}$가 그 함수이다.

**(4)의 증명.** 값이 $A$에 있는 함수의 공역은 $A'$으로 선언할 수 있으므로 $A^{\{1, \dots, n\}} \subseteq A'^{\{1, \dots, n\}}$이고, $v$는 $\{1, \dots, n\} - I$에서 $A'$으로의 함수이다. $a \in A$이면 $L'(a)(i)$와 $L(a)(i)$는 둘 다 $i \in I$에서 $a$, $i \notin I$에서 $v(i)$이다.

**(5)의 증명.** $L = L_{I,v}$, $M = L_{K,z}$라 하고 $K^{+} = \{n + i : i \in K\}$로 두자. $K^{+}$는 $\{n + 1, \dots, n + m\}$의 공집합이 아닌 부분집합이다. 세 함수의 $i$번째 좌표를 적으면 다음과 같다.

- $L(a) \frown w$: $i \in I$이면 $a$이고, $i \le n$이며 $i \notin I$이면 $v(i)$, $i > n$이면 $w(i - n)$이다. 움직이는 자리가 $I$인 조합적 직선이다.
- $u \frown M(a)$: $i \in K^{+}$이면 $a$이고, $i \le n$이면 $u(i)$, $i > n$이며 $i \notin K^{+}$이면 $z(i - n)$이다. 움직이는 자리가 $K^{+}$인 조합적 직선이다.
- $L(a) \frown M(a)$: $i \in I \cup K^{+}$이면 $a$이고, $i \le n$이며 $i \notin I$이면 $v(i)$, $i > n$이며 $i \notin K^{+}$이면 $z(i - n)$이다. 움직이는 자리가 $I \cup K^{+}$인 조합적 직선이다.

세 경우 모두 움직이지 않는 자리의 좌표는 $a$에 따라 달라지지 않고 움직이는 자리의 집합은 공집합이 아니다.

**(6)의 증명.** 전단사 $h : \{1, \dots, q\} \to A$를 하나 잡고, $\{0, 1, \dots, q\} = \{1, \dots, q\} \cup \{0\}$이라 하자. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 이 집합은 원소를 $q + 1$개 갖는다. $W$를 $\{1, \dots, n\}$에서 $\{0, 1, \dots, q\}$로의 함수 전체의 집합, $W_0$을 $W$의 원소 가운데 값 $0$을 갖지 않는 것 전체의 집합이라 하자. $W_0$은 $\{1, \dots, n\}$에서 $\{1, \dots, q\}$로의 함수 전체의 집합이므로 함수의 개수의 (3)에 의해 $|W| = (q+1)^n$, $|W_0| = q^n$이다. $W$는 서로소인 $W_0$과 $W - W_0$의 합집합이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $|W - W_0| = (q+1)^n - q^n$이다.

$g \in W - W_0$에 대하여 $I_g = g^{-1}(\{0\})$은 공집합이 아니고, $i \notin I_g$에서 $v_g(i) = h(g(i))$로 두면 $v_g$는 $\{1, \dots, n\} - I_g$에서 $A$로의 함수이다. $g$를 직선 $L_{I_g, v_g}$로 보내는 함수를 생각하자. $L_{I_g, v_g} = L_{I_{g'}, v_{g'}}$이면 (1)에 의해 $I_g = I_{g'}$이고 $v_g = v_{g'}$이며, $h$가 단사이므로 $g = g'$이다. 거꾸로 조합적 직선 $L_{I,v}$가 있으면, $i \in I$에서 $0$이고 $i \notin I$에서 $h(j) = v(i)$인 하나뿐인 $j$를 값으로 갖는 $g$는 $W - W_0$의 원소이고 $I_g = I$, $v_g = v$이다. 따라서 이 함수는 $W - W_0$에서 조합적 직선 전체의 집합으로의 전단사이고, [[finite-set|유한집합]]의 (F4)에 의해 (6)이 성립한다.
:::

## 예시와 반례

:::example[$3 \times 3$ 칸의 조합적 직선 일곱 개]
$A = \{1, 2, 3\}$, $n = 2$이면 점 $(i, j)$는 $i$째 줄 $j$째 칸으로 그릴 수 있습니다. (6)에 의해 조합적 직선은 $4^2 - 3^2 = 7$개입니다. 움직이는 자리가 $\{2\}$인 $(1, \ast)$, $(2, \ast)$, $(3, \ast)$는 세 가로줄이고, 움직이는 자리가 $\{1\}$인 $(\ast, 1)$, $(\ast, 2)$, $(\ast, 3)$은 세 세로줄이며, 움직이는 자리가 $\{1, 2\}$인 $(\ast, \ast)$는 대각선 $(1, 1)$, $(2, 2)$, $(3, 3)$입니다.
:::

:::counterexample[반대쪽 대각선 $(1, 3), (2, 2), (3, 1)$]
같은 $3 \times 3$ 칸에서 $a$를 $(a, 4 - a)$로 보내는 함수는 조합적 직선이 아닙니다. 두 좌표가 모두 변하므로 조합적 직선이라면 두 자리가 모두 움직이는 자리여서 $a = 1$에서의 값이 $(1, 1)$이어야 하는데, 실제 값은 $(1, 3)$입니다. $1$, $2$, $3$에 이 세 점을 다른 차례로 대응시켜도 조합적 직선이 되지 않습니다. 조합적 직선의 두 자리가 모두 움직이면 그 위의 점은 모두 두 좌표가 같습니다. 평면의 그림에서 곧은 줄이라는 것만으로는 모자랍니다.
:::

:::example[글자가 둘일 때의 두 점]
$A = \{0, 1\}$이면 조합적 직선 $L_{I,v}$ 위의 점은 $L_{I,v}(0)$과 $L_{I,v}(1)$의 둘입니다. 두 점은 고정된 자리에서 같고 움직이는 자리에서는 모두 $0$에서 $1$로 바뀝니다. 예를 들어 $(0, 1, 0, 1)$과 $(1, 1, 1, 1)$은 직선 $(\ast, 1, \ast, 1)$ 위의 두 점입니다. $(0, 1)$과 $(1, 0)$을 함께 지나는 조합적 직선은 없습니다. 한 자리는 $0$에서 $1$로, 다른 자리는 $1$에서 $0$으로 바뀌기 때문입니다.
:::

## 확인 질문

:::check[표에서 뽑은 직선의 자리]
$A = \{1, 2, 3\}$이고 $A^{\{1, \dots, 5\}}$의 조합적 직선 $L$이 $L(1) = (3, 1, 1, 2, 1)$, $L(2) = (3, 2, 2, 2, 2)$를 만족합니다. $L(3)$은 무엇입니까?

두 점의 좌표가 다른 자리는 $2$, $3$, $5$이므로 (1)의 증명에서 본 대로 $I = \{2, 3, 5\}$입니다. 고정된 자리의 값은 $v(1) = 3$, $v(4) = 2$입니다. 직선은 $(3, \ast, \ast, 2, \ast)$이고 $L(3) = (3, 3, 3, 2, 3)$입니다.
:::

:::check[서로 다른 글자를 넣어 이어 붙인 함수]
$A = \{0, 1\}$이고 $L$, $M$이 $A^{\{1\}}$의 대각선일 때, $a$를 $L(a) \frown M(1 - a)$로 보내는 함수는 조합적 직선입니까?

아닙니다. $0$은 $(0, 1)$로, $1$은 $(1, 0)$으로 갑니다. 첫째 자리는 $a$ 자신이지만 둘째 자리의 값 $1 - a$는 $a$도 아니고 고정된 값도 아닙니다. (5)의 셋째 함수에서 $L$과 $M$에 같은 $a$를 넣는 까닭이 이것입니다.
:::
