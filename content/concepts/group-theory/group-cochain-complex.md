---
title: 군의 코사슬 복합체
title_en: The Cochain Complex of a Group
aliases: [코사슬, n-코사슬, 코경계 사상, 비동차 코사슬, 군의 코사슬 복합체, cochain, coboundary map, inhomogeneous cochains, standard complex, bar complex]
kind: definition
field: group-theory
msc: ["20J06", "18G35"]
level: undergrad
summary: 군 G 와 G-가군 A 에 대하여 G 의 원소 n 개의 열에 A 의 원소를 대응시키는 함수를 n-코사슬이라 하고, 이웃한 두 원소를 곱해 가며 교대로 더하는 코경계 사상을 정한다. 코경계 사상을 이어서 두 번 하면 0 이므로 코사슬은 번호가 거꾸로 붙은 사슬 복합체를 이룬다. 0, 1, 2차의 코경계 사상을 식으로 적는다.
requires: [group, g-module, finite-product-in-a-group, power-in-a-group, finite-sums-in-a-ring, direct-sum-of-modules, modules-vector-spaces-and-abelian-groups, chain-complex, boundary-of-boundary-is-zero, number-of-functions, module-homomorphism]
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/Basic.lean:85–96 (d), 100–106 (d_eq), 119–125 (inhomogeneousCochains), 136–138 (d_comp_d); RepresentationTheory/Homological/GroupCohomology/LowDegree.lean:96–100, 123–127, 133–142 (d₀₁, d₁₂, d₂₃)"
    checked: original
    note: "출처의 d 는 이 항목의 식과 같은 꼴로, 가운데 합과 끝항을 j 가 0 부터 n 까지인 한 합에 부호 (−1)^(j+1) 로 묶어 적는다. 출처는 계수를 가환환 k 위의 선형 표현으로 두고 번호가 자연수인 코사슬 복합체를 만든다. 이 항목은 아벨군을 계수로 하고, 음의 번호에 영가군을 놓아 정수로 번호를 붙인 사슬 복합체로 본다. 출처는 이어서 두 번 하면 0 이라는 것을 막대 분해와의 동형으로 얻고, 이 항목의 (2)는 항을 짝지어 바로 증명한다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.1절, 분해 C_•(G, M) 의 정의 p.12; 비동차 코사슬을 말하는 문단 p.14"
    checked: original
    note: "p.12 의 d_r 의 식에 있는 부호 (−1)^k, (−1)^r 이 이 항목의 식의 부호와 같다. p.14 는 r-코사슬을 함수 G^r → M 으로 볼 수 있다고 적는다. 그 쪽의 코사이클 조건 식은 변수를 g₀, …, gₙ 의 n + 1개로 두면서 가운데 합에 부호를 적지 않고 그 합의 항에 g₀ 이 나오지 않으며 끝항의 부호를 (−1)ⁿ 으로 적어, p.12 의 식과 맞지 않는다. 이 항목은 p.12 의 식을 따른다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $A$가 [[g-module|G-가군]]이라 하자. 길이가 $n$인 열과 빈 열은 [[finite-product-in-a-group|군의 유한 곱]]의 것이고, 정수배와 유한 합 $\sum_{i=m}^{n}$은 [[power-in-a-group|군의 거듭제곱]]의 (4)와 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. $a \in A$이고 $i \ge 0$인 정수이면 $(-1)^i a$는 $i$가 짝수일 때 $a$, 홀수일 때 $-a$이다. 영가군 $\mathbb{Z}^0$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다.

**코사슬.** $n \ge 0$인 정수에 대하여 $G$의 원소의 길이 $n$인 열 $(g_1, \dots, g_n)$ 전체의 집합을 $G^n$으로 쓴다. $G^0$의 원소는 빈 열 하나이다. $G^n$에서 $A$로의 함수를 $G$의 $A$ 값 **$n$-코사슬**($n$-cochain)이라 하고, $n$-코사슬 전체의 집합을 $C^n(G, A)$로 쓴다. $f, f' \in C^n(G, A)$의 합 $f + f'$은 각 열에서의 값이 두 값의 합인 함수이다. $n < 0$인 정수에 대해서는 $C^n(G, A) = \mathbb{Z}^0$으로 정한다.

$0$-코사슬은 빈 열에서의 값 하나로 정해진다. 빈 열에서의 값이 $a \in A$인 $0$-코사슬을 같은 글자 $a$로 쓰고, 이렇게 $C^0(G, A)$를 $A$와 같은 군으로 본다.

**코경계 사상.** $n \ge 0$인 정수와 $f \in C^n(G, A)$에 대하여, $(n+1)$-코사슬 $d^nf$를 모든 $(g_1, \dots, g_{n+1}) \in G^{n+1}$에서
$$
\begin{aligned}
&(d^nf)(g_1, \dots, g_{n+1}) \\
&\quad = g_1\,f(g_2, \dots, g_{n+1}) \\
&\qquad + \sum_{i=1}^{n} (-1)^i f(\dots, g_ig_{i+1}, \dots) \\
&\qquad + (-1)^{n+1} f(g_1, \dots, g_n)
\end{aligned}
$$
으로 정한다. 가운데 합의 $i$번째 항에 있는 열은 $g_1, \dots, g_{n+1}$에서 이웃한 두 항 $g_i$, $g_{i+1}$을 곱 $g_ig_{i+1}$ 하나로 바꾼 길이 $n$인 열이다. $n < 0$이면 $d^n : C^n(G, A) \to C^{n+1}(G, A)$를 값이 $0$뿐인 함수로 정한다. $d^n$을 $n$번째 **코경계 사상**(coboundary map)이라 하고, 군과 가군을 밝혀야 하면 $d^n_{G,A}$로 쓴다. 위첨자 $n$은 언제나 적는다.

다음이 성립한다. 아래에서 $n$은 정수이다.

1. (아벨군과 준동형) $C^n(G, A)$는 위의 덧셈으로 아벨군이고, $d^n : C^n(G, A) \to C^{n+1}(G, A)$는 군 준동형이다. $G$와 $A$가 유한집합이면 $C^n(G, A)$도 유한집합이다.
2. (이어서 두 번) $d^{n+1} \circ d^n$은 값이 $0$뿐인 함수이다.
3. (사슬 복합체) 아벨군을 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 $\mathbb{Z}$-가군으로 보자. 각 정수 $p$에서 $C_p = C^{-p}(G, A)$, $\partial_p = d^{-p} : C_p \to C_{p-1}$로 두면, 이것은 $\mathbb{Z}$-가군의 [[chain-complex|사슬 복합체]]이다. 이 사슬 복합체를 $C(G, A)$로 쓰고 $G$의 $A$ 값 **코사슬 복합체**(cochain complex)라 한다.
4. (낮은 차수) $a \in A$, $f \in C^1(G, A)$, $f' \in C^2(G, A)$이면 모든 $g, h, k \in G$에서
   $$
   \begin{aligned}
   (d^0a)(g) &= ga - a, \\
   (d^1f)(g, h) &= g\,f(h) - f(gh) \\
   &\quad + f(g), \\
   (d^2f')(g, h, k) &= g\,f'(h, k) \\
   &\quad - f'(gh, k) \\
   &\quad + f'(g, hk) \\
   &\quad - f'(g, h)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $G$ be a group and $A$ a $G$-module. Sequences of length $n$ and the empty sequence are those of the entry on finite products in a group, and multiples and finite sums $\sum_{i=m}^{n}$ are those of the entries on powers in a group and on finite sums in a ring. For $a \in A$ and an integer $i \ge 0$, $(-1)^i a$ is $a$ if $i$ is even and $-a$ if $i$ is odd. The zero module $\mathbb{Z}^0$ is that of the entry on finite direct sums of modules.

**Cochains.** For an integer $n \ge 0$ we write $G^n$ for the set of all sequences $(g_1, \dots, g_n)$ of length $n$ of elements of $G$. The only element of $G^0$ is the empty sequence. A function from $G^n$ to $A$ is called an **$n$-cochain** of $G$ with values in $A$, and the set of all $n$-cochains is written $C^n(G, A)$. The sum $f + f'$ of $f, f' \in C^n(G, A)$ is the function whose value at each sequence is the sum of the two values. For integers $n < 0$ we put $C^n(G, A) = \mathbb{Z}^0$.

A $0$-cochain is determined by its single value at the empty sequence. We write the $0$-cochain with value $a \in A$ at the empty sequence by the same letter $a$, and in this way regard $C^0(G, A)$ as the same group as $A$.

**Coboundary maps.** For an integer $n \ge 0$ and $f \in C^n(G, A)$ we define the $(n+1)$-cochain $d^nf$ by
$$
\begin{aligned}
&(d^nf)(g_1, \dots, g_{n+1}) \\
&\quad = g_1\,f(g_2, \dots, g_{n+1}) \\
&\qquad + \sum_{i=1}^{n} (-1)^i f(\dots, g_ig_{i+1}, \dots) \\
&\qquad + (-1)^{n+1} f(g_1, \dots, g_n)
\end{aligned}
$$
for all $(g_1, \dots, g_{n+1}) \in G^{n+1}$. The sequence in the $i$th term of the middle sum is the sequence of length $n$ obtained from $g_1, \dots, g_{n+1}$ by replacing the two neighbouring terms $g_i$, $g_{i+1}$ by the single product $g_ig_{i+1}$. For $n < 0$ we let $d^n : C^n(G, A) \to C^{n+1}(G, A)$ be the function whose only value is $0$. We call $d^n$ the $n$th **coboundary map**, and write $d^n_{G,A}$ when the group and the module must be made explicit. The superscript $n$ is always written.

The following hold, where $n$ is an integer.

1. (Abelian groups and homomorphisms) $C^n(G, A)$ is an abelian group under the addition above, and $d^n : C^n(G, A) \to C^{n+1}(G, A)$ is a group homomorphism. If $G$ and $A$ are finite sets, then so is $C^n(G, A)$.
2. (Twice in a row) $d^{n+1} \circ d^n$ is the function whose only value is $0$.
3. (Chain complex) Regard abelian groups as $\mathbb{Z}$-modules as in the entry on modules, vector spaces and abelian groups. Putting $C_p = C^{-p}(G, A)$ and $\partial_p = d^{-p} : C_p \to C_{p-1}$ for each integer $p$ gives a chain complex of $\mathbb{Z}$-modules. We write $C(G, A)$ for this chain complex and call it the **cochain complex** of $G$ with values in $A$.
4. (Low degrees) If $a \in A$, $f \in C^1(G, A)$ and $f' \in C^2(G, A)$, then for all $g, h, k \in G$
   $$
   \begin{aligned}
   (d^0a)(g) &= ga - a, \\
   (d^1f)(g, h) &= g\,f(h) - f(gh) \\
   &\quad + f(g), \\
   (d^2f')(g, h, k) &= g\,f'(h, k) \\
   &\quad - f'(gh, k) \\
   &\quad + f'(g, hk) \\
   &\quad - f'(g, h).
   \end{aligned}
   $$
:::

## 직관

$(d^0a)(g) = ga - a$는 $a$가 $g$에 의해 얼마나 움직이는지를 잽니다. 이 값이 모두 $0$이면 $a$는 불변원입니다. $(d^1f)(g, h) = g\,f(h) - f(gh) + f(g)$는 함수 $f : G \to A$가 곱을 합으로 바꾸는 데서 얼마나 어긋나는지를 잽니다. 작용이 자명하면 이것은 $f(h) - f(gh) + f(g)$이고, 모두 $0$이라는 것은 $f$가 준동형이라는 것입니다.

일반의 $d^n$은 같은 생각을 이어 갑니다. $n + 1$개의 원소 $g_1, \dots, g_{n+1}$을 $n$개로 줄이는 방법이 $n + 2$가지 있습니다. 맨 앞을 떼거나, 이웃한 둘을 곱하거나, 맨 뒤를 떼는 것입니다. 맨 앞을 뗄 때는 떼어 낸 $g_1$이 $A$에 작용합니다. 이 $n + 2$개의 값을 부호를 번갈아 붙여 더한 것이 $d^nf$입니다.

두 번 줄이는 방법은 순서를 바꾸어도 결과가 같은 것끼리 둘씩 짝을 이루고, 짝의 부호가 반대입니다. 그래서 $d^{n+1} \circ d^n$에서는 모든 항이 지워집니다. [[boundary-of-boundary-is-zero|단체의 경계의 경계]]가 $0$인 것과 같은 까닭입니다.

번호는 커지는 쪽으로 갑니다. 이 사이트의 사슬 복합체에서는 경계 사상이 번호를 하나 줄이므로, $C^n(G, A)$를 $-n$번째 자리에 놓습니다. 그러면 사슬 복합체에 관해 증명한 것을 그대로 쓸 수 있습니다.

## 증명

:::idea
$g_1, \dots, g_{n+1}$을 $n$개로 줄이는 함수 $s_0, \dots, s_{n+1}$을 정하고, 두 번 줄일 때의 등식 $s_i \circ s_j = s_{j-1} \circ s_i$($i < j$)를 확인한다. 그러면 $d^{n+1}(d^nf)$의 값을 이루는 항들이 부호가 반대인 둘씩 짝지어진다.
:::

:::hint
$s_i \circ s_j = s_{j-1} \circ s_i$에서 $j = i + 1$이고 두 함수가 이웃한 곱을 만드는 경우가 결합법칙이다. 맨 앞을 두 번 떼는 경우에는 $g_1(g_2a) = (g_1g_2)a$를 쓴다.
:::

:::proof
**(1)** $n < 0$이면 $C^n(G, A)$는 원소가 하나인 아벨군이고 $d^n$은 영 준동형이다. $n \ge 0$이라 하자. 값마다 더하므로 결합법칙과 교환법칙은 $A$의 것에서 나오고, 모든 값이 $0$인 함수가 항등원, 각 열에서의 값이 $-f$의 값인 함수가 역원이다. 따라서 $C^n(G, A)$는 아벨군이다. $f, f' \in C^n(G, A)$이면 $G$-가군의 조건에 의해
$$
\begin{aligned}
&g_1\bigl(f + f'\bigr)(g_2, \dots, g_{n+1}) \\
&\quad = g_1f(g_2, \dots, g_{n+1}) \\
&\qquad + g_1f'(g_2, \dots, g_{n+1})
\end{aligned}
$$
이고, $(-1)^i(a + b) = (-1)^ia + (-1)^ib$이므로 환의 유한 합의 (6)의 (i)에 의해 $d^n(f + f') = d^nf + d^nf'$이다.

$G$와 $A$가 유한집합이고 $n \ge 0$이면 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $\{1, \dots, n\}$에서 $G$로의 함수 전체인 $G^n$이 유한집합이고, 다시 같은 (3)에 의해 $C^n(G, A)$도 유한집합이다.

**(2)** $n < 0$이면 $d^nf = 0$이고 (1)에 의해 $d^{n+1}(0) = 0$이다. $n \ge 0$이라 하자.

*열을 줄이는 함수.* $m \ge 0$인 정수와 $0 \le i \le m + 1$인 정수 $i$에 대하여 $s_i : G^{m+1} \to G^m$을 다음과 같이 정한다. $s_0$은 첫 항을 뗀다. $1 \le i \le m$이면 $s_i$는 이웃한 $i$번째 항과 $i + 1$번째 항을 그 곱 하나로 바꾼다. $s_{m+1}$은 끝항을 뗀다. $\gamma = (g_1, \dots, g_{m+1}) \in G^{m+1}$과 $f \in C^m(G, A)$에 대하여 정의를 다시 적으면
$$
\begin{aligned}
(d^mf)(\gamma) &= g_1f(s_0\gamma) \\
&\quad + \sum_{i=1}^{m+1} (-1)^i f(s_i\gamma)
\end{aligned}
$$
이다.

*두 번 줄이기.* $\gamma = (g_1, \dots, g_{n+2}) \in G^{n+2}$이고 $0 \le i < j \le n + 2$이면
$$
s_i(s_j\gamma) = s_{j-1}(s_i\gamma)
$$
임을 보이자. $j = i + 1$인 경우는 셋이다. $i = 0$이면 양쪽 모두 $(g_3, \dots, g_{n+2})$이다. $1 \le i \le n$이면 양쪽 모두 $g_i$, $g_{i+1}$, $g_{i+2}$를 원소 하나로 바꾼 열이고, 그 원소는 왼쪽에서 $g_i(g_{i+1}g_{i+2})$, 오른쪽에서 $(g_ig_{i+1})g_{i+2}$이므로 같다. $i = n + 1$이면 왼쪽은 끝항을 두 번 뗀 것이고 오른쪽은 끝의 두 항을 곱한 다음 그것을 뗀 것이므로 둘 다 $(g_1, \dots, g_n)$이다.

$j \ge i + 2$라 하자. $s_i$가 떼거나 곱하는 항은 $i + 1$번째 이하이고, $s_j$가 떼거나 곱하는 항은 $j$번째 이상이므로 두 일은 서로 다른 항에 한다. $s_i$를 먼저 하면 $j$번째 이후의 항은 자리가 하나씩 앞으로 가므로, 원래의 $j$번째 자리에서 할 일은 $j - 1$번째 자리에서 할 일이 된다. $s_j$를 먼저 하면 $i + 1$번째 이하의 항은 자리가 그대로이다. 따라서 양쪽은 같은 열이다.

*짝짓기.* $F = d^nf$라 하자. $0 \le j \le n + 2$이면 길이가 $n + 1 \ge 1$인 열 $s_j\gamma$의 첫 항은 $j = 0$일 때 $g_2$, $j = 1$일 때 $g_1g_2$, $j \ge 2$일 때 $g_1$이다. 원소 $c_{i,j} \in G$($0 \le i \le n + 1$, $0 \le j \le n + 2$)를
$$
\begin{aligned}
c_{0,0} &= c_{0,1} = g_1g_2, \\
c_{0,j} &= g_1 \quad (j \ge 2), \\
c_{i,0} &= g_1 \quad (i \ge 1), \\
c_{i,j} &= e \quad (i \ge 1,\ j \ge 1)
\end{aligned}
$$
로 정하고 $t_{i,j} = (-1)^{i+j}\,c_{i,j}\,f(s_i(s_j\gamma))$로 두자. $j = 0$인 항에서는 $g_1(g_2a) = (g_1g_2)a$를 쓰면
$$
\begin{aligned}
(d^{n+1}F)(\gamma) &= g_1F(s_0\gamma) \\
&\quad + \sum_{j=1}^{n+2} (-1)^j F(s_j\gamma) \\
&= \sum_{(i,j) \in I} t_{i,j}
\end{aligned}
$$
이다. 여기서 $I$는 $0 \le i \le n + 1$, $0 \le j \le n + 2$인 정수의 순서쌍 $(i, j)$ 전체의 집합이고, 오른쪽은 아벨군 값의 유한집합 위의 합의 것이다(그 항목의 (2)의 (i)과 (9)).

$I$를 $i < j$인 부분 $P$와 $i \ge j$인 부분 $Q$로 나눈다. $(i, j)$를 $(j - 1, i)$로 보내는 함수 $\tau$는 $P$에서 $Q$로의 전단사이다. $(i, j) \in P$이면 $i \le j - 1 \le n + 1$이므로 $\tau(i, j) \in Q$이고, $(i', j') \in Q$를 $(j', i' + 1) \in P$로 보내는 함수가 역함수이다. $(i, j) \in P$에 대하여 $t_{j-1,i} = -t_{i,j}$이다. 부호는 $(-1)^{j-1+i} = -(-1)^{i+j}$이고, 앞에서 보인 등식에 의해 $f(s_{j-1}(s_i\gamma)) = f(s_i(s_j\gamma))$이며, $c_{j-1,i} = c_{i,j}$이기 때문이다. 마지막 등식은 $(i, j) = (0, 1)$이면 $c_{0,0} = c_{0,1}$, $i = 0$이고 $j \ge 2$이면 $c_{j-1,0} = g_1 = c_{0,j}$, $i \ge 1$이면 $j - 1 \ge 1$이므로 양쪽 모두 $e$라는 것이다. 그 합의 (3), (4), (7)에 의해
$$
\begin{aligned}
\sum_{(i,j) \in I} t_{i,j} &= \sum_{(i,j) \in P} t_{i,j} \\
&\quad + \sum_{(i,j) \in P} t_{j-1,i} = 0
\end{aligned}
$$
이다. 따라서 $d^{n+1}(d^nf) = 0$이다.

**(3)** (1)과 [[module-homomorphism|가군 준동형]]의 (7)의 (i)에 의해 $\partial_p = d^{-p}$는 $C^{-p}(G, A) = C_p$에서 $C^{-p+1}(G, A) = C_{p-1}$로의 $\mathbb{Z}$-준동형이다. (2)에 의해 $\partial_{p-1} \circ \partial_p = d^{-p+1} \circ d^{-p}$는 영 준동형이다.

**(4)** $n = 0$이면 가운데 합은 빈 합이고 끝의 부호는 $(-1)^1$이며, $f$의 자리에 오는 열은 두 번 모두 빈 열이다. $n = 1$이면 가운데 합의 항은 $i = 1$ 하나이고 끝의 부호는 $(-1)^2$이다. $n = 2$이면 가운데 합의 항은 $-f'(gh, k)$와 $f'(g, hk)$이고 끝의 부호는 $(-1)^3$이다.
:::

## 예시와 반례

:::example[처음 두 코경계 사상을 이어 보기]
$a \in A$이고 $f = d^0a$, 곧 $f(g) = ga - a$라 합시다. 그러면
$$
\begin{aligned}
(d^1f)(g, h) &= g(ha - a) \\
&\quad - \bigl((gh)a - a\bigr) \\
&\quad + (ga - a)
\end{aligned}
$$
입니다. $g(ha - a) = (gh)a - ga$이므로 여섯 항이 둘씩 지워져 $0$입니다. 증명의 짝짓기로 말하면 $(gh)a$는 $s_0 \circ s_0$과 $s_0 \circ s_1$, $ga$는 $s_1 \circ s_0$과 $s_0 \circ s_2$, $a$는 $s_1 \circ s_1$과 $s_1 \circ s_2$에서 나옵니다.
:::

:::example[원소가 둘인 군의 1-코사슬]
$G = \{e, \sigma\}$가 원소가 둘인 군이고 $A$가 $G$-가군이라 합시다. $1$-코사슬 $f$는 두 값 $p = f(e)$, $q = f(\sigma)$로 정해집니다. $\sigma^2 = e$이므로
$$
\begin{aligned}
(d^1f)(e, e) &= p, \\
(d^1f)(e, \sigma) &= p, \\
(d^1f)(\sigma, e) &= \sigma p, \\
(d^1f)(\sigma, \sigma) &= \sigma q - p + q
\end{aligned}
$$
입니다. 따라서 $d^1f = 0$인 것은 정확히 $p = 0$이고 $\sigma q = -q$일 때입니다. $A = \mathbb{Z}$에서 작용이 자명하면 $q = 0$뿐이고, 작용이 $\sigma a = -a$이면 $q$는 아무 정수나 됩니다.
:::

:::counterexample[부호를 번갈아 붙이지 않은 식]
$d^1$의 식에서 부호를 모두 $+$로 바꾼 $(\delta f)(g, h) = g\,f(h) + f(gh) + f(g)$를 생각합시다. $G = \{e, \sigma\}$가 $\mathbb{Z}$에 $\sigma a = -a$로 작용하고 $f = d^0(1)$이면 $f(e) = 0$, $f(\sigma) = -2$입니다. 그런데 $(\delta f)(e, \sigma) = -2 - 2 + 0 = -4$이므로 $\delta(d^0(1)) \ne 0$입니다. 이 식으로는 사슬 복합체가 되지 않습니다.
:::

## 확인 질문

:::check[$|G| = 2$이고 $|A| = 3$이면 $C^2(G, A)$의 원소는 몇 개인가?]
$G^2$의 원소는 $4$개이고 $2$-코사슬은 각 원소에 $A$의 원소를 하나씩 정하는 것이므로 $3^4 = 81$개입니다.
:::

:::check[$f$가 $1$-코사슬이면 $(d^1f)(e, e)$는 무엇이고, $f'$이 $2$-코사슬이면 $(d^2f')(e, e, e)$는 무엇인가?]
$(d^1f)(e, e) = f(e) - f(e) + f(e) = f(e)$이고, $(d^2f')(e, e, e) = f'(e, e) - f'(e, e) + f'(e, e) - f'(e, e) = 0$입니다. 항이 $n + 2$개이므로 $n$이 홀수이면 하나가 남고 짝수이면 모두 지워집니다.
:::
