---
title: 길이가 유계인 재귀
title_en: Bounded Recursion on Notation
aliases: [유계 재귀, 단어에 대한 재귀, 길이가 유계인 되풀이, 코뱀의 재귀, limited recursion on notation, bounded recursion, iteration with bounded length]
kind: theorem
field: computer-science
msc: ["68Q15", "03D20"]
level: undergrad
proof: full
summary: 단어의 글자를 하나씩 읽으며 값을 고쳐 가는 재귀는, 고치는 규칙이 다항 시간 함수이고 도중에 나오는 값의 길이가 모두 입력의 길이의 다항식 이하이면 다항 시간 함수를 준다. 여러 값을 함께 고치는 재귀와 정해진 횟수만큼 되풀이하는 것도 그렇다. 길이의 가정을 빼면 성립하지 않는다.
requires: [polynomial-time-function, closure-of-polynomial-time-functions, building-turing-machines, time-and-space-of-a-turing-machine, string-of-symbols, formal-language, reversal-and-homomorphisms-of-regular-languages, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: oliveira-meta-mathematics-of-complexity
    loc: "2.1 Complexity Theory, p.3"
    checked: original
    note: "출처는 수를 이진 표기로 보고 f(x⃗, y)를 f(x⃗, ⌊y/2⌋)로 정하는 재귀를 limited recursion on notation 이라 부르며, 유계 조건을 다항 시간 함수의 모임 안의 함수 k(x⃗, y) 이하라는 것으로 둔다. FP 가 기본 함수들을 포함하고 합성과 이 재귀에 닫힌 가장 작은 모임이라는 정리를 코뱀의 것으로 증명 없이 적는다. 이 항목의 (1)은 그 가운데 FP 가 이 재귀에 닫혀 있다는 쪽을, 단어에 대한 재귀와 길이의 상한으로 바꾸어 적은 것이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Internal/PolyTimeLoops.lean:51 (foldl'), 91 (foldlWith), 250 (foldlWith_of_bounded_growth), 363 (iterateWith_of_bounded_growth)"
    checked: original
    note: "(1)은 목록을 훑는 foldlWith, (3)은 iterateWith, (4)는 이름에 of_bounded_growth 가 붙은 정리에 해당한다. 출처도 길이가 바퀴마다 처음 입력의 길이의 다항식만큼만 느는 것을 가정한다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "The Class P, Why P is closed under composition, theory-of-computation-notes.tex:24516–24520 (The stage-counting principle)"
    checked: original
    note: "출처도 단계의 수, 한 단계의 시간과 함께 도중에 나오는 단어의 길이가 유계일 것을 가정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
다항 시간 함수, $\mathsf{FP}$, 다항 상한은 [[polynomial-time-function|다항 시간 함수]]의 것이고, 입력 알파벳, 다항식으로 유계, 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 단어는 [[formal-language|언어와 언어의 연산]]의 것이다. 아래에서 $r \ge 0$이고 $A$, $B_1, \dots, B_r$, $D$는 입력 알파벳, $Y = B_1^* \times \cdots \times B_r^*$이며, $\vec{y} \in Y$의 길이를 $|\vec{y}|$로 쓴다. $x$는 $A^*$의 원소, $a$는 $A$의 원소를 나타낸다.

**단어에 대한 재귀.** $g : Y \to D^*$와 $h_a : A^* \times Y \times D^* \to D^*$($a \in A$)가 함수일 때, 모든 $x$, $a$, $\vec{y}$에서
$$
\begin{aligned}
f(\varepsilon, \vec{y}) &= g(\vec{y}), \\
f(xa, \vec{y}) &= h_a(x, \vec{y}, f(x, \vec{y}))
\end{aligned}
$$
인 함수 $f : A^* \times Y \to D^*$가 정확히 하나 있다. 이것을 $g$와 $h_a$들로 **단어에 대한 재귀**(recursion on notation)로 정한 함수라 한다.

다음이 성립한다. (1)–(4), (6)에서 재귀하는 단어 $x$의 자리가 첫째가 아니어도 같은 결론이 성립한다.

1. (길이가 유계인 재귀) $g$와 모든 $h_a$가 $\mathsf{FP}$의 원소이고, 다항식으로 유계인 함수 $q$가 있어 모든 $x$, $\vec{y}$에서 $|f(x, \vec{y})| \le q(|x| + |\vec{y}|)$이면 $f \in \mathsf{FP}$이다.
2. (여러 값을 함께) $m \ge 1$이고 $D_1, \dots, D_m$이 입력 알파벳, $g_j : Y \to D_j^*$와 $h_{j,a} : A^* \times Y \times D_1^* \times \cdots \times D_m^* \to D_j^*$가 $\mathsf{FP}$의 원소라 하자($1 \le j \le m$, $a \in A$). 모든 $j$에서
   $$
   \begin{aligned}
   f_j(\varepsilon, \vec{y}) &= g_j(\vec{y}), \\
   f_j(xa, \vec{y}) &= h_{j,a}(x, \vec{y}, \\
   &\qquad z_1, \dots, z_m), \\
   z_i &= f_i(x, \vec{y})
   \end{aligned}
   $$
   인 함수 $f_j : A^* \times Y \to D_j^*$들이 정확히 한 가지 있다. 다항식으로 유계인 $q$가 있어 모든 $j$, $x$, $\vec{y}$에서 $|f_j(x, \vec{y})| \le q(|x| + |\vec{y}|)$이면 $f_1, \dots, f_m$은 모두 $\mathsf{FP}$의 원소이다.
3. (되풀이) $s : Y \times D^* \to D^*$가 $\mathsf{FP}$의 원소라 하자. $s^{(0)}(\vec{y}, z) = z$, $s^{(j+1)}(\vec{y}, z) = s(\vec{y}, s^{(j)}(\vec{y}, z))$로 둔다. 다항식으로 유계인 $q$가 있어 모든 수 $j$와 $\vec{y}$, $z$에서 $|s^{(j)}(\vec{y}, z)| \le q(j + |\vec{y}| + |z|)$이면, $(x, \vec{y}, z) \in A^* \times Y \times D^*$에서 값이 $s^{(|x|)}(\vec{y}, z)$인 함수는 $\mathsf{FP}$의 원소이다. 특히 $x = 1^j$에서 값은 $s^{(j)}(\vec{y}, z)$이다.
4. (길이의 가정이 저절로 성립하는 꼴) $p$가 다항식으로 유계인 함수라 하자.
   - (i) $g \in \mathsf{FP}$이고 모든 $a$, $x$, $\vec{y}$, $z$에서 $|h_a(x, \vec{y}, z)| \le |z| + p(|x| + |\vec{y}|)$이면 (1)의 $q$가 있다.
   - (ii) $g_j \in \mathsf{FP}$이고 모든 $a$, $x$, $\vec{y}$, $z_1, \dots, z_m$에서 $h_{1,a}, \dots, h_{m,a}$의 $(x, \vec{y}, z_1, \dots, z_m)$에서의 값의 길이의 합이 $|z_1| + \cdots + |z_m| + p(|x| + |\vec{y}|)$ 이하이면 (2)의 $q$가 있다.
   - (iii) 모든 $\vec{y}$, $z$에서 $|s(\vec{y}, z)| \le |z| + p(|\vec{y}|)$이면 (3)의 $q$가 있다.
5. (가정을 뺄 수 없다) $f(\varepsilon) = 1$, $f(xa) = f(x)f(x)$인 함수 $f : \{1\}^* \to \{1\}^*$는 $\mathsf{FP}$의 원소인 $g$, $h_1$로 단어에 대한 재귀로 정해지지만 $\mathsf{FP}$의 원소가 아니다.
6. (앞에서부터) $g$와 모든 $h_a$가 $\mathsf{FP}$의 원소라 하자. 모든 $x$, $a$, $\vec{y}$에서 $f(\varepsilon, \vec{y}) = g(\vec{y})$, $f(ax, \vec{y}) = h_a(x, \vec{y}, f(x, \vec{y}))$인 함수 $f : A^* \times Y \to D^*$가 정확히 하나 있다. (1)의 $q$가 있으면 $f \in \mathsf{FP}$이고, (4)의 (i)의 부등식이 성립하면 그런 $q$가 있다.
:::

:::english
Polynomial-time functions, $\mathsf{FP}$ and polynomial bounds are as in "polynomial-time functions"; input alphabets, polynomially bounded functions and numbers are as in "time and space of a Turing machine". Words are as in "languages and operations on languages". Below, $r \ge 0$, the $A$, $B_1, \dots, B_r$, $D$ are input alphabets, $Y = B_1^* \times \cdots \times B_r^*$, and the length of $\vec{y} \in Y$ is written $|\vec{y}|$. The letter $x$ denotes elements of $A^*$ and $a$ elements of $A$.

**Recursion on words.** For functions $g : Y \to D^*$ and $h_a : A^* \times Y \times D^* \to D^*$ ($a \in A$) there is exactly one function $f : A^* \times Y \to D^*$ with
$$
\begin{aligned}
f(\varepsilon, \vec{y}) &= g(\vec{y}), \\
f(xa, \vec{y}) &= h_a(x, \vec{y}, f(x, \vec{y}))
\end{aligned}
$$
for all $x$, $a$, $\vec{y}$. It is said to be defined from $g$ and the $h_a$ by **recursion on notation**.

The following hold. In (1)–(4) and (6) the same conclusion holds if the place of the word $x$ on which we recurse is not the first.

1. (Bounded recursion) If $g$ and all $h_a$ are in $\mathsf{FP}$ and there is a polynomially bounded function $q$ with $|f(x, \vec{y})| \le q(|x| + |\vec{y}|)$ for all $x$, $\vec{y}$, then $f \in \mathsf{FP}$.
2. (Several values at once) Let $m \ge 1$, let $D_1, \dots, D_m$ be input alphabets, and let $g_j : Y \to D_j^*$ and $h_{j,a} : A^* \times Y \times D_1^* \times \cdots \times D_m^* \to D_j^*$ be in $\mathsf{FP}$ ($1 \le j \le m$, $a \in A$). There is exactly one family of functions $f_j : A^* \times Y \to D_j^*$ with
   $$
   \begin{aligned}
   f_j(\varepsilon, \vec{y}) &= g_j(\vec{y}), \\
   f_j(xa, \vec{y}) &= h_{j,a}(x, \vec{y}, \\
   &\qquad z_1, \dots, z_m), \\
   z_i &= f_i(x, \vec{y})
   \end{aligned}
   $$
   for all $j$. If there is a polynomially bounded $q$ with $|f_j(x, \vec{y})| \le q(|x| + |\vec{y}|)$ for all $j$, $x$, $\vec{y}$, then $f_1, \dots, f_m$ are all in $\mathsf{FP}$.
3. (Iteration) Let $s : Y \times D^* \to D^*$ be in $\mathsf{FP}$. Put $s^{(0)}(\vec{y}, z) = z$ and $s^{(j+1)}(\vec{y}, z) = s(\vec{y}, s^{(j)}(\vec{y}, z))$. If there is a polynomially bounded $q$ with $|s^{(j)}(\vec{y}, z)| \le q(j + |\vec{y}| + |z|)$ for all numbers $j$ and all $\vec{y}$, $z$, then the function with value $s^{(|x|)}(\vec{y}, z)$ at $(x, \vec{y}, z) \in A^* \times Y \times D^*$ is in $\mathsf{FP}$. In particular its value at $x = 1^j$ is $s^{(j)}(\vec{y}, z)$.
4. (Forms in which the length assumption is automatic) Let $p$ be a polynomially bounded function.
   - (i) If $g \in \mathsf{FP}$ and $|h_a(x, \vec{y}, z)| \le |z| + p(|x| + |\vec{y}|)$ for all $a$, $x$, $\vec{y}$, $z$, then there is a $q$ as in (1).
   - (ii) If the $g_j$ are in $\mathsf{FP}$ and, for all $a$, $x$, $\vec{y}$, $z_1, \dots, z_m$, the sum of the lengths of the values of $h_{1,a}, \dots, h_{m,a}$ at $(x, \vec{y}, z_1, \dots, z_m)$ is at most $|z_1| + \cdots + |z_m| + p(|x| + |\vec{y}|)$, then there is a $q$ as in (2).
   - (iii) If $|s(\vec{y}, z)| \le |z| + p(|\vec{y}|)$ for all $\vec{y}$, $z$, then there is a $q$ as in (3).
5. (The assumption cannot be dropped) The function $f : \{1\}^* \to \{1\}^*$ with $f(\varepsilon) = 1$ and $f(xa) = f(x)f(x)$ is defined by recursion on notation from $g$, $h_1$ in $\mathsf{FP}$ but is not in $\mathsf{FP}$.
6. (From the front) Let $g$ and all $h_a$ be in $\mathsf{FP}$. There is exactly one function $f : A^* \times Y \to D^*$ with $f(\varepsilon, \vec{y}) = g(\vec{y})$ and $f(ax, \vec{y}) = h_a(x, \vec{y}, f(x, \vec{y}))$ for all $x$, $a$, $\vec{y}$. If there is a $q$ as in (1), then $f \in \mathsf{FP}$; and if the inequality of (4)(i) holds, there is such a $q$.
:::

## 직관

긴 영수증의 금액을 더하는 일을 떠올려 봅시다. 한 줄을 읽을 때마다 지금까지의 합을 고쳐 적고, 다 읽으면 끝납니다. 필요한 것은 "지금까지의 합과 새 줄을 보고 새 합을 구하는 방법" 하나입니다. 단어에 대한 재귀는 이것을 단어에 대해 하는 것이고, $x$가 읽은 부분, $z = f(x, \vec{y})$가 지금까지의 값, $h_a$가 고치는 방법입니다.

줄이 $n$개이고 한 번 고치는 데 걸리는 시간이 유계이면 전체 시간도 그 곱쯤입니다. 그런데 한 번 고치는 시간은 지금까지의 값의 길이에 달려 있습니다. 값이 바퀴마다 두 배로 길어지면 $n$바퀴 뒤에는 $2^n$배가 되고, 값을 적는 것만으로도 다항식을 넘습니다. (5)가 바로 그 예입니다. 그래서 (1)은 도중의 값이 모두 짧다는 것을 가정합니다.

이 가정은 대개 쉽게 확인됩니다. (4)가 말하듯 바퀴마다 길이가 많아야 어떤 다항식만큼 **더해지면** 충분합니다. 더해지는 것은 괜찮고 곱해지는 것이 위험합니다. 값이 어떤 범위를 넘지 않는다는 것을 따로 아는 경우(나머지처럼)에는 (1)을 바로 씁니다.

예를 들어 $x$에 나오는 $1$의 개수를 $1$의 줄로 적는 함수는 $g = \varepsilon$, $h_0(x, z) = z$, $h_1(x, z) = z1$로 정해집니다. $x = 1011$이면 값은 $\varepsilon, 1, 1, 11, 111$로 바뀝니다. 길이는 바퀴마다 $1$ 이하로 늘어나므로 (4)의 (i)과 (1)에 의해 이 함수는 다항 시간 함수입니다.

## 증명

:::idea
$x$를 다른 테이프로 뒤집어 옮긴 뒤 훑으면 $x$의 글자를 처음부터 읽게 된다. 읽은 부분과 지금까지의 값을 테이프 하나씩에 두고, 바퀴마다 $h_a$의 깨끗한 프로그램을 쓴다. 나머지는 여러 값을 구분하는 글자로 묶거나 재귀의 식을 바꾸어 (1)로 보낸다.
:::

:::hint
한 바퀴의 시간을 $|x| + |\vec{y}|$와 $q$의 값으로 어림하고 바퀴의 수를 곱한다.
:::

:::hint
(2)에서는 $D_j$들에 없는 글자 $c$로 $f_1, \dots, f_m$의 값을 묶는다.
:::

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. TS (2)의 (iv)에 의해 $q$와 $p$는 다항 상한으로 잡을 수 있고, 다항 상한은 단조이다. (1)–(4), (6)에서 $x$의 자리가 첫째가 아닌 경우는 CL (2)로 자리를 바꾸면 된다.

**재귀로 정해진다는 것.** [[string-of-symbols|기호열]]의 (7)을, $A^* \times (D^*)^Y$에 값을 갖는 함수에 처음 값 $(\varepsilon, g)$와 "$((x, \phi), a)$를 $(xa, \phi')$으로, $\phi'(\vec{y}) = h_a(x, \vec{y}, \phi(\vec{y}))$"인 규칙으로 쓰면, $x$에 $(x, f(x, \cdot))$을 대응시키는 함수를 얻는다. 하나뿐이라는 것은 $|x|$에 대한 [[mathematical-induction|귀납법]]이다.

**(1)** $n = |x| + |\vec{y}|$라 하고, $g$의 깨끗한 프로그램의 다항 상한을 $P_g$라 한다. $A$가 유한하므로 모든 $h_a$의 깨끗한 프로그램의 걸음 수를 함께 누르는 다항 상한 $P_h$가 있다(다항 상한 유한 개의 합 이상인 다항 상한을 잡는다). $A = \emptyset$이면 $x$는 $\varepsilon$뿐이므로 $f$는 $\vec{y}$에서 값이 $g(\vec{y})$인 함수이고 CL (2)에 의한다. $A \ne \emptyset$이라 하자. 테이프를 다음과 같이 쓴다. 여기에 $g$와 $h_a$의 깨끗한 프로그램이 빌려 쓰는 테이프를 더한다.

| 테이프 | 내용 |
|---|---|
| $e$, $y_1, \dots, y_r$ | 입력 $x$, $\vec{y}$ |
| $o$ | 지금까지의 값(끝에는 답) |
| $u$ | 아직 읽지 않은 부분을 뒤집은 것 |
| $x'$ | 읽은 부분 |
| $v$, $b$ | 임시 |

다음을 차례로 한다(BT (3)).
- $g$의 깨끗한 프로그램을 $\vec{y}$에서 $o$로 한다(PF (3)). $P_g(n)$걸음 이하.
- $e$를 $u$로 뒤집어 옮긴다(BT (8)의 (iii)). $3|x| + 1$걸음.
- $u$를 훑는다(BT (6)). 글자 $a$를 지울 때마다 다음 $F_a$를 한다: $h_a$의 깨끗한 프로그램을 $x'$, $\vec{y}$, $o$에서 $v$로 하고, $o$를 비우고, $v$를 $b$로, $b$를 $o$로 뒤집어 옮기고, $x'$에 $a$를 붙인다.
- $x'$을 $b$로, $b$를 $e$로 뒤집어 옮긴다. $6|x| + 2$걸음.

BT (6)의 $V$는 $e$, $v$, $b$와 빌려 쓰는 테이프의 단어가 $\varepsilon$이고 $u$, $x'$의 단어가 $A^*$, $y_i$의 단어가 $B_i^*$, $o$의 단어가 $D^*$의 원소인 $w$ 전체이다. $F_a$는 $V$ 전체에서 정의되고 값이 $V$의 원소이며 $u$를 바꾸지 않는다.

$x = a_1 \cdots a_l$이라 하자. 훑기를 시작할 때 $u$의 단어는 $a_l \cdots a_1$이므로 $j$번째로 지우는 글자는 $a_j$이다. $j$에 대한 귀납법으로, $F_{a_j}$를 하고 나면 $x'$의 단어는 $a_1 \cdots a_j$이고 $o$의 단어는 $f(a_1 \cdots a_j, \vec{y})$이다. 따라서 끝나면 $o$에 $f(x, \vec{y})$가 있고, 마지막 줄 뒤에 $e$는 다시 $x$이며, $\vec{y}$는 그대로이고 나머지는 비어 있다.

걸음 수를 센다. 다항 상한이 단조이므로 도중의 $o$의 단어의 길이는 모두 $Q = q(n)$ 이하이다. $F_a$의 걸음 수는
$$
\begin{aligned}
&P_h(n + Q) + (Q + 1) \\
&\quad + 2(3Q + 1) + 2
\end{aligned}
$$
이하이고 훑기의 걸음 수는 이것에 $1$을 더한 수의 $|x|$배에 $1$을 더한 것 이하이다. $|x| \le n$이므로 전체 걸음 수는 TS (2)의 (ii), (iii)에 의해 다항식으로 유계인 함수 이하이고, TS (2)의 (iv)와 PF (2)에 의해 $f \in \mathsf{FP}$이다.

**(2)** $\square$도 ${\blacktriangleright}$도 아니고 어느 $D_j$의 원소도 아닌 정수 $c$를 잡고 $D = D_1 \cup \cdots \cup D_m \cup \{c\}$로 둔다. $D^*$에 값을 갖는 함수 $F$를 다음 재귀로 정한다.
$$
\begin{aligned}
F(\varepsilon, \vec{y}) &= \langle g_1(\vec{y}), \dots, g_m(\vec{y}) \rangle_c, \\
F(xa, \vec{y}) &= H_a(x, \vec{y}, F(x, \vec{y}))
\end{aligned}
$$
여기서 $z \in D^*$에 대하여 $z_i = \operatorname{part}_i(z)$로 두고 $H_a(x, \vec{y}, z)$는 $h_{1,a}(x, \vec{y}, z_1, \dots, z_m), \dots, h_{m,a}(x, \vec{y}, z_1, \dots, z_m)$을 $c$로 묶은 단어이다. $|x|$에 대한 귀납법으로 $f_j(x, \vec{y}) = \operatorname{part}_j(F(x, \vec{y}))$인 $f_j$들이 (2)의 식을 만족하고, 식을 만족하는 $f_j$들은 이것뿐이며, $F(x, \vec{y}) = \langle f_1(x, \vec{y}), \dots, f_m(x, \vec{y}) \rangle_c$이다. CL (8)의 (i)과 CL (1), (2)에 의해 $F(\varepsilon, \cdot)$과 $H_a$는 $\mathsf{FP}$의 원소이고, $|F(x, \vec{y})| \le m\, q(|x| + |\vec{y}|) + m - 1$이다. (1)에 의해 $F \in \mathsf{FP}$이고, CL (8)의 (i)과 CL (1)에 의해 $f_j \in \mathsf{FP}$이다.

**(3)** 매개변수를 $(\vec{y}, z) \in Y \times D^*$로 하고 $g(\vec{y}, z) = z$, $h_a(x, \vec{y}, z, w) = s(\vec{y}, w)$로 재귀하면 $|x|$에 대한 귀납법으로 $f(x, \vec{y}, z) = s^{(|x|)}(\vec{y}, z)$이다. $g$와 $h_a$는 PF (6)의 (ii)와 CL (2)에 의해 $\mathsf{FP}$의 원소이고, 길이의 가정은 $j = |x|$로 둔 것이다. (1)을 쓴다.

**(4)** $p$는 다항 상한으로 잡았다.
(i) $|x|$에 대한 귀납법으로 $|f(x, \vec{y})| \le |g(\vec{y})| + |x|\, p(|x| + |\vec{y}|)$이다. $x = \varepsilon$이면 등호이고, $xa$에서는 앞의 값에 $p(|x| + |\vec{y}|)$ 이하가 더해지며 $p$가 단조이기 때문이다. PF (1)에 의해 $|g(\vec{y})| \le P(|\vec{y}|)$인 다항 상한 $P$가 있으므로 $q(n) = P(n) + n\, p(n)$으로 두면 되고, TS (2)의 (i), (ii)에 의해 이것은 다항식으로 유계이다.
(ii) $f_1(x, \vec{y}), \dots, f_m(x, \vec{y})$의 길이의 합에 대해 같은 귀납법을 쓰면, 이 합은 $|g_1(\vec{y})| + \cdots + |g_m(\vec{y})| + |x|\, p(|x| + |\vec{y}|)$ 이하이다. 각각의 길이는 합 이하이므로 (i)에서와 같이 $q$를 잡는다.
(iii) $j$에 대한 귀납법으로 $|s^{(j)}(\vec{y}, z)| \le |z| + j\, p(|\vec{y}|)$이므로 $q(n) = n + n\, p(n)$으로 두면 된다.

**(5)** $g = 1$은 상수이고 $h_1(x, z) = zz$는 이어 붙이기에 같은 단어를 두 번 넣은 것이므로 PF (6)과 CL (2)에 의해 둘 다 $\mathsf{FP}$의 원소이다. $|x|$에 대한 귀납법으로 $|f(x)| = 2^{|x|}$이다. $f \in \mathsf{FP}$라 하면 PF (1)에 의해 $C, d \ge 1$이 있어 모든 $n$에서 $2^n \le C n^d + C$이다. 거듭제곱의 계산은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)을 쓴다. 귀납법으로 $m + 1 \le 2^m$이므로 $C \le 2^C$이고, $n = 2^m$을 넣으면
$$
\begin{aligned}
2^{2^m} &\le 2C \cdot 2^{md} \\
&\le 2^{md + C + 1}
\end{aligned}
$$
이다. 따라서 모든 $m$에서 $2^m \le md + C + 1$이다. $m = C + d + 5$로 두면 $C + 1 \le m$이고 $d + 1 \le m$이므로 $md + C + 1 \le m(d + 1) \le m^2$이다. 그런데 $m \ge 5$이면 $m^2 < 2^m$이다. $m = 5$에서 $25 < 32$이고, $m \ge 5$에서 성립하면 $m^2 \ge 5m > 2m + 1$이므로 $(m + 1)^2 < 2m^2 < 2^{m+1}$이다. 모순이다.

**(6)** $x$ 대신 $\operatorname{rev}(x)$로 말한다. $f'(\varepsilon, \vec{y}) = g(\vec{y})$, $f'(xa, \vec{y}) = h_a(\operatorname{rev}(x), \vec{y}, f'(x, \vec{y}))$인 $f'$은 단어에 대한 재귀로 하나로 정해진다. [[reversal-and-homomorphisms-of-regular-languages|뒤집기와 준동형]]의 (1)에 의해 $\operatorname{rev}(xa) = a \operatorname{rev}(x)$이고 두 번 뒤집으면 처음 단어이므로, $f$가 (6)의 식을 만족하는 것은 정확히 모든 $x$, $\vec{y}$에서 $f(x, \vec{y}) = f'(\operatorname{rev}(x), \vec{y})$일 때이다. 뒤집어도 길이가 같으므로 $f$의 길이의 가정은 $f'$의 것과 같고, (4)의 (i)의 부등식도 그대로 옮겨진다. PF (6)의 (iii)과 CL (1)에 의해 $f'$의 재귀의 재료는 $\mathsf{FP}$의 원소이므로 (1)에 의해 $f' \in \mathsf{FP}$이고, 다시 CL (1)에 의해 $f \in \mathsf{FP}$이다.
:::

## 예시와 반례

:::example[이웃한 같은 글자를 하나로]
$A = \{0, 1\}$에서 이어진 같은 글자를 하나로 줄이는 함수를 재귀로 적어 봅시다. $g = \varepsilon$이고, $h_a(x, z)$는 "$z$의 마지막 글자가 $a$이면 $z$, 아니면 $za$"입니다. $x = 00110$이면 값은 $\varepsilon, 0, 0, 01, 01, 010$으로 바뀝니다. 길이는 바퀴마다 $1$ 이하로 늘어나므로 (4)의 (i)이 성립합니다. "$z$의 마지막 글자가 $a$이다"가 다항 시간 관계라는 것도 같은 방법으로 보일 수 있습니다. $z$에 대한 재귀로 마지막 글자를 구하면 됩니다.
:::

:::example[두 값을 함께 고치기]
$x$의 앞부분에서 $0$과 $1$ 가운데 어느 쪽이 더 많이 나왔는지를 줄곧 지켜보려면 두 개수를 함께 들고 있어야 합니다. (2)에서 $m = 2$로 두고 $f_1$은 $0$의 개수만큼 쓴 $1$, $f_2$는 $1$의 개수만큼 쓴 $1$로 합니다. 글자 하나마다 둘 가운데 하나만 한 글자 길어지므로 길이의 합은 $1$ 이하로 늘고 (4)의 (ii)가 성립합니다.
:::

:::counterexample[바퀴마다 두 배]
(5)의 함수에서 $f(1^{10})$의 길이는 $1024$이고 $f(1^{30})$의 길이는 $10$억이 넘습니다. 한 바퀴의 일은 "지금 단어를 한 번 더 적는다"뿐이라 바퀴 하나만 보면 다항 시간입니다. 느린 까닭은 바퀴의 수가 아니라 다루는 단어가 길어지는 데 있습니다.
:::

:::counterexample[마지막 값만 짧은 재귀]
(1)은 모든 $x$에서 $f(x, \vec{y})$가 짧다고 가정합니다. 도중의 값도 $f$의 값이므로 함께 눌립니다. (3)처럼 되풀이할 때에도 마지막 값만 보아서는 안 됩니다. "$|z| < |y|$이면 $zz$, 아니면 $z$"처럼 멈출 길이를 매개변수 $y$로 정해 두면 도중의 값이 늘 $|z| + 2|y|$ 이하이므로 안전하지만, 단어를 두 배로 늘리기를 입력의 길이만큼 되풀이한 뒤 맨 끝에 지우는 계산은 답이 짧아도 (3)의 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[바퀴마다 값의 길이가 처음 입력의 길이만큼 늘어나면 (4)를 쓸 수 있을까요?]
그렇습니다. (i)에서 매개변수에 처음 입력을 넣어 두면 늘어나는 길이가 $|\vec{y}|$ 이하이므로 $p(n) = n$으로 둘 수 있습니다. $n$바퀴 뒤의 길이는 처음 길이에 $n \cdot n$쯤을 더한 것입니다. 바퀴마다 "지금 값의 길이만큼" 늘어나면 두 배가 되므로 쓸 수 없습니다.
:::

:::check[(1)의 증명에서 읽은 부분 x′ 을 따로 적어 두는 까닭은 무엇일까요?]
$h_a$가 $x$를 입력으로 받기 때문입니다. $a_1 \cdots a_j$까지 읽었을 때 다음 값은 $h_a(a_1 \cdots a_j, \vec{y}, z)$이므로 읽은 부분이 있어야 합니다. 또 마지막에 입력 $x$를 제자리에 되돌리는 데에도 쓰입니다.
:::
