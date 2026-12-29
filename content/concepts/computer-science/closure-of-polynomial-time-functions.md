---
title: 다항 시간 함수의 합성과 경우 나누기
title_en: Closure Properties of Polynomial-Time Functions
aliases: [다항 시간 함수의 합성, 경우 나누기, 다항 시간 관계의 논리 연산, 구분 글자로 묶기, 단어 여러 개를 하나로, composition of polynomial-time functions, definition by cases, pairing words]
kind: theorem
field: computer-science
msc: ["68Q15"]
level: undergrad
proof: full
summary: 다항 시간 함수를 다항 시간 함수에 넣은 것, 다항 시간에 답할 수 있는 물음에 따라 다항 시간 함수 가운데 하나를 고르는 것은 다시 다항 시간 함수이다. 다항 시간 관계는 부정과 그리고와 또는에 닫혀 있다. 여러 단어를 구분하는 글자로 이어 하나로 묶고 다시 푸는 일도 다항 시간에 되므로, 여러 자리의 관계를 언어 하나로 바꾸어 말할 수 있다.
requires: [polynomial-time-function, building-turing-machines, time-and-space-of-a-turing-machine, formal-language, string-of-symbols, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "The Class P, Why P is closed under composition, theory-of-computation-notes.tex:24501 (Composition of polynomial bounds), 24516–24520 (The stage-counting principle)"
    checked: original
    note: "출처는 다항식의 합성을 먼저 보이고, 단계의 수와 한 단계의 시간으로 전체 시간을 어림한다. (1)의 시간 어림도 이와 같다."
  - ref: afp-cook-levin
    loc: "Composing.thy:1–56 (Composing functions); Basics.thy:1473 (Pairing strings); Symbol_Ops.thy:1223 (Extracting the elements of a pair)"
    checked: original
    note: "출처는 한 자리 함수 둘의 합성을 두 기계의 테이프를 나란히 두어 만든다. 두 단어의 짝은 구분 글자로 이은 뒤 글자마다 두 비트로 옮긴다. (8)은 구분 글자로 잇는 데까지만 하고 자리의 수를 정하지 않는다. 짝에서 두 단어를 꺼내는 기계가 (8)의 풀기에 해당한다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/P.lean:101 (compl_mem_P); Complexity/Computability/Complexity/Classes/P/Closure.lean:40 (inter_mem_P), 56 (union_mem_P), 64 (symmDiff_mem_P)"
    checked: original
    note: "(4)의 여집합, 교집합, 합집합에 해당한다. 64 행은 둘 가운데 하나에만 속하는 것의 모임도 P 에 속한다는 정리이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
다항 시간 함수, $\mathsf{FP}$, 다항 시간 관계, $\mathsf{P}$, 다항 상한은 [[polynomial-time-function|다항 시간 함수]]의 것이고, 입력 알파벳과 $A_1^* \times \cdots \times A_r^*$은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 단어는 [[formal-language|언어와 언어의 연산]]의 것이고, 글자가 단어에 나온다는 것과 앞부분은 [[string-of-symbols|기호열]]의 것이다. 아래에서 $r, s \ge 0$이고 $A_i$, $B_j$, $A$, $B$는 입력 알파벳, $X = A_1^* \times \cdots \times A_r^*$이다.

1. (합성) $f : B_1^* \times \cdots \times B_s^* \to A^*$와 $g_j : X \to B_j^*$($1 \le j \le s$)가 $\mathsf{FP}$의 원소이면, $\vec{x} \in X$에서 값이 $f(g_1(\vec{x}), \dots, g_s(\vec{x}))$인 함수도 $\mathsf{FP}$의 원소이다.
2. (자리 바꾸기) $f : B_1^* \times \cdots \times B_s^* \to A^*$가 $\mathsf{FP}$의 원소이고, $a : \{1, \dots, s\} \to \{1, \dots, r\}$이 모든 $j$에서 $A_{a(j)} \subseteq B_j$인 함수이면, $\vec{x} \in X$에서 값이 $f(x_{a(1)}, \dots, x_{a(s)})$인 함수도 $\mathsf{FP}$의 원소이다. 자리 몇 개에 정해 둔 단어를 넣은 것도 그렇다.
3. (경우 나누기) $m \ge 1$이고 $R_1, \dots, R_m \subseteq X$가 $\mathsf{P}$에 속하며 $g_0, g_1, \dots, g_m : X \to A^*$가 $\mathsf{FP}$의 원소라 하자. $R_i(\vec{x})$인 $i$가 있으면 그런 가장 작은 $i$에서 $h(\vec{x}) = g_i(\vec{x})$이고, 없으면 $h(\vec{x}) = g_0(\vec{x})$인 함수 $h$는 $\mathsf{FP}$의 원소이다.
4. (논리 연산과 대입) $R, S \subseteq X$가 $\mathsf{P}$에 속하면 $X - R$, $R \cap S$, $R \cup S$도 $\mathsf{P}$에 속한다. $R \subseteq B_1^* \times \cdots \times B_s^*$이 $\mathsf{P}$에 속하고 $g_j : X \to B_j^*$가 $\mathsf{FP}$의 원소이면 $R(g_1(\vec{x}), \dots, g_s(\vec{x}))$인 $\vec{x}$ 전체도 $\mathsf{P}$에 속한다. 특히 $f, g : X \to A^*$가 $\mathsf{FP}$의 원소이면 $\{\vec{x} : f(\vec{x}) = g(\vec{x})\}$은 $\mathsf{P}$에 속한다.
5. (유한 개는 상관없다) $X$의 유한 부분집합은 $\mathsf{P}$에 속한다. $f, g : X \to A^*$에서 $f(\vec{x}) \ne g(\vec{x})$인 $\vec{x}$가 유한 개이고 $f \in \mathsf{FP}$이면 $g \in \mathsf{FP}$이다. 따라서 $\mathsf{P}$에 속하는 관계와 유한 개의 원소에서만 다른 관계도 $\mathsf{P}$에 속한다.
6. (입력의 알파벳 늘리기) $1 \le i \le r$에서 $A_i \subseteq B_i$이고 $v \in A^*$라 하자. $f : X \to A^*$가 $\mathsf{FP}$의 원소이면, $\vec{x} \in X$에서 $f(\vec{x})$이고 다른 곳에서 $v$인 함수 $B_1^* \times \cdots \times B_r^* \to A^*$도 $\mathsf{FP}$의 원소이다. $R \subseteq X$일 때, $X$의 부분집합으로서 $R \in \mathsf{P}$인 것과 $B_1^* \times \cdots \times B_r^*$의 부분집합으로서 $R \in \mathsf{P}$인 것은 같다.
7. (글자 앞과 뒤) $c \in B$라 하자. $y \in B^*$에 $c$가 나오면 $y = u c v$이고 $u$에 $c$가 나오지 않는 $u$, $v$가 하나씩 있다. $\operatorname{before}_c(y) = u$, $\operatorname{after}_c(y) = v$로 쓰고, $c$가 나오지 않으면 $\operatorname{before}_c(y) = y$, $\operatorname{after}_c(y) = \varepsilon$으로 정한다. 두 함수 $B^* \to B^*$는 $\mathsf{FP}$의 원소이고, $c$가 나오는 $y$ 전체의 언어는 $\mathsf{P}$에 속한다.
8. (묶기와 풀기) $r \ge 1$이고 $c$가 어느 $A_i$의 원소도 아니며 $B$가 $A_1, \dots, A_r$와 $c$를 모두 포함한다고 하자. $\vec{x} \in X$에 대하여 $B$ 위의 단어
   $$
   \langle \vec{x} \rangle_c = x_1 c\, x_2 c \cdots c\, x_r
   $$
   를 $\vec{x}$를 $c$로 **묶은 단어**라 한다. $y = \langle \vec{x} \rangle_c$이면 $\operatorname{part}_i(y) = x_i$로, $y \in B^*$가 이 꼴이 아니면 $\operatorname{part}_i(y) = \varepsilon$으로 정한다($1 \le i \le r$).
   - (i) $\vec{x}$는 $\langle \vec{x} \rangle_c$에서 하나로 정해진다. $\vec{x}$에서 값이 $\langle \vec{x} \rangle_c$인 함수 $X \to B^*$와 $\operatorname{part}_i : B^* \to A_i^*$는 $\mathsf{FP}$의 원소이고, 묶은 단어 전체의 언어는 $\mathsf{P}$에 속한다. $|\langle \vec{x} \rangle_c| = |\vec{x}| + r - 1$이다.
   - (ii) $R \subseteq X$가 $\mathsf{P}$에 속하는 것은 정확히 언어 $\{\langle \vec{x} \rangle_c : \vec{x} \in R\}$이 $\mathsf{P}$에 속할 때이다.
   - (iii) $f : X \to A^*$가 $\mathsf{FP}$의 원소인 것은 정확히, $\langle \vec{x} \rangle_c$에서 값이 $f(\vec{x})$이고 묶은 단어가 아닌 $y$에서 값이 $\varepsilon$인 함수 $B^* \to A^*$가 $\mathsf{FP}$의 원소일 때이다.
:::

:::english
Polynomial-time functions, $\mathsf{FP}$, polynomial-time relations, $\mathsf{P}$ and polynomial bounds are as in "polynomial-time functions"; input alphabets and $A_1^* \times \cdots \times A_r^*$ are as in "time and space of a Turing machine". Words are as in "languages and operations on languages"; occurrence of a letter in a word and prefixes are as in "strings of symbols". Below, $r, s \ge 0$, the $A_i$, $B_j$, $A$, $B$ are input alphabets, and $X = A_1^* \times \cdots \times A_r^*$.

1. (Composition) If $f : B_1^* \times \cdots \times B_s^* \to A^*$ and $g_j : X \to B_j^*$ ($1 \le j \le s$) are in $\mathsf{FP}$, then so is the function with value $f(g_1(\vec{x}), \dots, g_s(\vec{x}))$ at $\vec{x} \in X$.
2. (Rearranging places) If $f : B_1^* \times \cdots \times B_s^* \to A^*$ is in $\mathsf{FP}$ and $a : \{1, \dots, s\} \to \{1, \dots, r\}$ is a function with $A_{a(j)} \subseteq B_j$ for all $j$, then the function with value $f(x_{a(1)}, \dots, x_{a(s)})$ at $\vec{x} \in X$ is in $\mathsf{FP}$. The same holds if fixed words are put in some of the places.
3. (Definition by cases) Let $m \ge 1$, let $R_1, \dots, R_m \subseteq X$ be in $\mathsf{P}$ and $g_0, g_1, \dots, g_m : X \to A^*$ in $\mathsf{FP}$. The function $h$ with $h(\vec{x}) = g_i(\vec{x})$ for the least $i$ with $R_i(\vec{x})$ if there is one, and $h(\vec{x}) = g_0(\vec{x})$ otherwise, is in $\mathsf{FP}$.
4. (Logical operations and substitution) If $R, S \subseteq X$ are in $\mathsf{P}$, so are $X - R$, $R \cap S$ and $R \cup S$. If $R \subseteq B_1^* \times \cdots \times B_s^*$ is in $\mathsf{P}$ and the $g_j : X \to B_j^*$ are in $\mathsf{FP}$, then the set of all $\vec{x}$ with $R(g_1(\vec{x}), \dots, g_s(\vec{x}))$ is in $\mathsf{P}$. In particular, if $f, g : X \to A^*$ are in $\mathsf{FP}$, then $\{\vec{x} : f(\vec{x}) = g(\vec{x})\}$ is in $\mathsf{P}$.
5. (Finitely many do not matter) Finite subsets of $X$ are in $\mathsf{P}$. If $f, g : X \to A^*$ have $f(\vec{x}) \ne g(\vec{x})$ for only finitely many $\vec{x}$ and $f \in \mathsf{FP}$, then $g \in \mathsf{FP}$. Hence a relation that differs from a relation in $\mathsf{P}$ in only finitely many elements is in $\mathsf{P}$.
6. (Enlarging the input alphabets) Let $A_i \subseteq B_i$ for $1 \le i \le r$ and $v \in A^*$. If $f : X \to A^*$ is in $\mathsf{FP}$, so is the function $B_1^* \times \cdots \times B_r^* \to A^*$ with value $f(\vec{x})$ at $\vec{x} \in X$ and $v$ elsewhere. For $R \subseteq X$, $R \in \mathsf{P}$ as a subset of $X$ is the same as $R \in \mathsf{P}$ as a subset of $B_1^* \times \cdots \times B_r^*$.
7. (Before and after a letter) Let $c \in B$. If $c$ occurs in $y \in B^*$, there are unique $u$, $v$ with $y = u c v$ and $c$ not occurring in $u$. We write $\operatorname{before}_c(y) = u$, $\operatorname{after}_c(y) = v$; if $c$ does not occur, we put $\operatorname{before}_c(y) = y$ and $\operatorname{after}_c(y) = \varepsilon$. The two functions $B^* \to B^*$ are in $\mathsf{FP}$, and the language of all $y$ in which $c$ occurs is in $\mathsf{P}$.
8. (Joining and splitting) Let $r \ge 1$, let $c$ belong to none of the $A_i$, and let $B$ contain $A_1, \dots, A_r$ and $c$. For $\vec{x} \in X$ the word
   $$
   \langle \vec{x} \rangle_c = x_1 c\, x_2 c \cdots c\, x_r
   $$
   over $B$ is called the word **joining** $\vec{x}$ by $c$. We put $\operatorname{part}_i(y) = x_i$ if $y = \langle \vec{x} \rangle_c$, and $\operatorname{part}_i(y) = \varepsilon$ if $y \in B^*$ is not of this form ($1 \le i \le r$).
   - (i) $\vec{x}$ is determined by $\langle \vec{x} \rangle_c$. The function $X \to B^*$ with value $\langle \vec{x} \rangle_c$ at $\vec{x}$ and the functions $\operatorname{part}_i : B^* \to A_i^*$ are in $\mathsf{FP}$, and the language of all joined words is in $\mathsf{P}$. We have $|\langle \vec{x} \rangle_c| = |\vec{x}| + r - 1$.
   - (ii) $R \subseteq X$ is in $\mathsf{P}$ exactly when the language $\{\langle \vec{x} \rangle_c : \vec{x} \in R\}$ is in $\mathsf{P}$.
   - (iii) $f : X \to A^*$ is in $\mathsf{FP}$ exactly when the function $B^* \to A^*$ with value $f(\vec{x})$ at $\langle \vec{x} \rangle_c$ and value $\varepsilon$ at every $y$ that is not a joined word is in $\mathsf{FP}$.
:::

## 직관

요리법에 "앞에서 만든 육수를 붓는다"라고 적을 수 있는 까닭은 육수를 만드는 일이 끝나면 냄비 하나에 육수만 담겨 있기 때문입니다. [[polynomial-time-function|깨끗한 프로그램]]이 바로 그런 요리법입니다. 답 하나만 테이프에 남고 나머지는 치워져 있으므로, 그 테이프를 다음 프로그램의 입력으로 그대로 쓸 수 있습니다.

걱정할 것은 시간입니다. $g$의 답이 길면 $f$가 오래 걸립니다. 그러나 다항 시간 함수의 답은 길이가 다항식으로 유계이고, 다항식에 다항식을 넣은 것도 다항식입니다. 예를 들어 $g$의 답이 $n^2 + 1$글자 이하이고 $f$가 길이 $m$인 입력에서 $m^3$걸음 이하이면, 합쳐서 $(n^2 + 1)^3$걸음쯤입니다.

이 정리를 알고 나면 기계를 다시 말할 일이 줄어듭니다. 어떤 함수가 다항 시간 함수임을 보일 때 상태표를 적는 대신, 이미 아는 함수를 넣고 경우를 나누어 적으면 됩니다. (8)은 여러 자리의 관계와 한 자리의 언어를 오가는 통로입니다. 언어의 모임으로 정의한 말들을 "단어 $x$와 $y$ 사이의 관계"에도 쓸 수 있게 해 줍니다.

## 증명

:::idea
깨끗한 프로그램을 이어 하기와 갈래로 잇는다. 기계를 직접 만지는 것은 (1), (3)의 $m = 1$, (7)뿐이고, 나머지는 이 셋에서 함수의 식으로 나온다.
:::

:::hint
(4)의 교집합은 "$R$이면 $\chi_S$, 아니면 $0$"이라는 경우 나누기이다.
:::

:::hint
(7)에서 "이미 $c$를 보았는가"는 테이프 하나가 비어 있는지로 기억할 수 있다.
:::

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 프로그램은 모두 더미 배치에서 말하고, PF (3)에 따라 빌려 쓰는 테이프를 넉넉히 두고 깨끗한 프로그램을 부품으로 쓴다. 여러 부품이 빌리는 테이프는 같은 것이어도 된다. 부품이 끝나면 다시 비기 때문이다.

**(1)** $n = |\vec{x}|$라 하고 $g_j$의 깨끗한 프로그램의 다항 상한을 $P_j$, $f$의 것을 $P$라 한다. PF (1)에 의해 다항 상한 $S_j$가 있어 $|g_j(\vec{x})| \le S_j(n)$이다. 테이프는 입력 $r$개, 출력 $o$, 임시 $v_1, \dots, v_s$, 그리고 빌려 쓰는 테이프이다. 다음을 차례로 한다(BT (3)).
- $j = 1, \dots, s$의 순서로 $g_j$의 깨끗한 프로그램을 입력에서 $v_j$로. $P_j(n)$걸음 이하.
- $f$의 깨끗한 프로그램을 $v_1, \dots, v_s$에서 $o$로. $P(S_1(n) + \cdots + S_s(n))$걸음 이하. 다항 상한이 단조이기 때문이다.
- $j = 1, \dots, s$의 순서로 $v_j$를 비운다(BT (8)의 (ii)). $S_j(n) + 1$걸음 이하.

끝나면 $o$에 $f(g_1(\vec{x}), \dots, g_s(\vec{x}))$가 있고 입력은 그대로이며 나머지는 비어 있다. 걸음 수는 TS (2)의 (ii), (iii)에 의해 다항식으로 유계이므로 TS (2)의 (iv)에 의해 다항 상한 이하이고, PF (2)에 의해 이 함수는 $\mathsf{FP}$의 원소이다. $s = 0$이면 첫 줄과 셋째 줄이 없다.

**(2)** PF (6)의 (ii)와 PF (4)에 의해 $\vec{x}$에서 값이 $x_{a(j)}$인 함수 $X \to B_j^*$는 $\mathsf{FP}$의 원소이고, 정해 둔 단어를 값으로 하는 함수는 PF (6)의 (i)에 의해 그렇다. (1)을 쓴다.

**(3)** 먼저 $m = 1$이라 하자. 테이프는 입력, 출력 $o$, 임시 $v$, 빌려 쓰는 테이프이다. $\chi_{R_1}$의 깨끗한 프로그램을 입력에서 $v$로 하고, $v$의 끝 글자로 갈래를 한다(BT (4)). 끝 글자가 $1$이면 $\operatorname{pop}_v$를 하고 $g_1$의 깨끗한 프로그램을, $0$이면 $\operatorname{pop}_v$를 하고 $g_0$의 깨끗한 프로그램을 입력에서 $o$로 한다. 다른 글자인 경우는 없으므로 $\operatorname{Id}$로 둔다. 걸음 수는 세 다항 상한의 합에 $2$를 더한 것 이하이고, 끝나면 $v$는 비어 있다.

$m \ge 2$이면 $R_2, \dots, R_m$과 $g_0, g_2, \dots, g_m$으로 같은 식으로 정한 함수를 $h'$이라 할 때 $h$는 "$R_1$이면 $g_1$, 아니면 $h'$"이므로 $m$에 대한 [[mathematical-induction|귀납법]]으로 나온다.

**(4)** $X - R$의 특성함수는 "$R$이면 $0$, 아니면 $1$", $R \cap S$의 것은 "$R$이면 $\chi_S$, 아니면 $0$", $R \cup S$의 것은 "$R$이면 $1$, 아니면 $\chi_S$"이므로 (3)과 PF (6)의 (i)을 쓴다. 대입한 관계의 특성함수는 $\chi_R$과 $g_1, \dots, g_s$의 합성이므로 (1)을 쓴다. 마지막 문장은 PF (6)의 (iv)의 관계 $x = y$에 $f$와 $g$를 대입한 것이다.

**(5)** $r = 0$이면 $X$의 부분집합은 $X$와 $\emptyset$뿐이고 PF (6)의 (iv)이다. $r \ge 1$이고 $\vec{u} \in X$이면 $\{\vec{u}\}$는 $r$개의 관계 $x_i = u_i$의 교집합이고, 이것들은 PF (6)의 (i), (ii)와 (4)에 의해 $\mathsf{P}$에 속한다. 유한 부분집합은 이런 것 유한 개의 합집합이거나 공집합이므로 (4)에 의해 $\mathsf{P}$에 속한다. $f$와 $g$가 다른 곳이 $\vec{u}_1, \dots, \vec{u}_m$($m \ge 1$)이면 $g$는 "$\vec{x} = \vec{u}_i$이면 $g(\vec{u}_i)$, 어느 것도 아니면 $f(\vec{x})$"이므로 (3)에 의해 $\mathsf{FP}$의 원소이다. $m = 0$이면 $f = g$이다. 마지막 문장은 특성함수에 이것을 쓴 것이다.

**(6)** $r = 0$이면 할 일이 없다. PF (6)의 (iv)에 의해 $A_i$ 위의 언어 $A_i^*$는 $\mathsf{P}$에 속하고, PF (5)의 (ii)에 의해 $B_i$ 위의 언어로서도 그렇다. 따라서 (3)에 의해 "$x \in A_i^*$이면 $x$, 아니면 $\varepsilon$"인 함수 $B_i^* \to B_i^*$는 $\mathsf{FP}$의 원소이고, 값이 모두 $A_i^*$의 원소이므로 PF (4)에 의해 $p_i : B_i^* \to A_i^*$로 보아도 그렇다. 구하는 함수는 "모든 $i$에서 $x_i \in A_i^*$이면 $f(p_1(x_1), \dots, p_r(x_r))$, 아니면 $v$"이므로 (1)–(4)에 의해 $\mathsf{FP}$의 원소이다. 관계에 대해서는 $\chi_R$과 $v = 0$에 이것을 쓰고, 거꾸로는 PF (4)의 제한이다.

**(7)** $y = b_1 \cdots b_l$에 $c$가 나오면 $b_i = c$인 가장 작은 $i$에서 $u = b_1 \cdots b_{i-1}$, $v = b_{i+1} \cdots b_l$이고, 다른 $i$로는 $u$에 $c$가 나오므로 이것뿐이다. 두 함수의 깨끗한 프로그램을 만든다. 테이프 $1$은 $y$, $2$는 출력, $3$과 $4$는 빌려 쓰는 테이프이다. 다음을 차례로 한다.
- 테이프 $1$을 테이프 $3$으로 뒤집어 옮긴다(BT (8)의 (iii)). $3l + 1$걸음.
- 테이프 $3$을 훑는다(BT (6)). 글자 $a$를 지울 때마다 테이프 $1$에 $a$를 붙이고, 테이프 $4$의 끝 글자로 갈래를 한다. 비어 있으면($c$를 아직 보지 않았다), $a = c$일 때 테이프 $4$에 $1$을 붙이고, $a \ne c$일 때 $\operatorname{before}_c$에서는 테이프 $2$에 $a$를 붙이고 $\operatorname{after}_c$에서는 아무것도 하지 않는다. 비어 있지 않으면, $\operatorname{before}_c$에서는 아무것도 하지 않고 $\operatorname{after}_c$에서는 테이프 $2$에 $a$를 붙인다. 한 글자에 $1 + 2 + 1 + 2$걸음 이하이므로 $6l + 1$걸음 이하.
- 테이프 $4$를 비운다. $2$걸음 이하.

훑기는 $y$의 글자를 처음부터 차례로 읽는다. 테이프 $1$은 $y$로 돌아오고, 테이프 $2$에는 첫 $c$의 앞 또는 뒤의 글자가 차례로 적힌다. $c$가 나오지 않으면 $\operatorname{before}_c$에서는 $y$ 전체가, $\operatorname{after}_c$에서는 $\varepsilon$이 적힌다. 걸음 수는 $9l + 4$ 이하이므로 PF (2)에 의해 두 함수는 $\mathsf{FP}$의 원소이다. $c$가 $y$에 나오는 것은 정확히 $\operatorname{before}_c(y) \ne y$일 때이므로 (4)에 의해 그런 $y$ 전체는 $\mathsf{P}$에 속한다.

**(8)** (i) $\langle \vec{x} \rangle_c$는 $\vec{x}$의 성분과 단어 $c$를 차례로 이어 붙인 것이므로 PF (6)의 (i)–(iii)과 (1)에 의해 $\mathsf{FP}$의 원소이다. 길이는 이어 붙인 단어의 길이의 합이다.

$y \in B^*$에 대하여 $\alpha_0(y) = y$, $\alpha_i(y) = \operatorname{after}_c(\alpha_{i-1}(y))$로 둔다. (7)과 (1)에 의해 $\mathsf{FP}$의 원소이다. 다음 조건을 $(\star)$라 하자.
- $1 \le i < r$이면 $\alpha_{i-1}(y)$에 $c$가 나오고 $\operatorname{before}_c(\alpha_{i-1}(y)) \in A_i^*$이다.
- $\alpha_{r-1}(y) \in A_r^*$이다.

$y = \langle \vec{x} \rangle_c$이면 $x_i$에 $c$가 나오지 않으므로 $i$에 대한 귀납법으로 $\alpha_{i-1}(y) = x_i c \cdots c\, x_r$이고, $(\star)$가 성립하며 $1 \le i < r$에서 $x_i = \operatorname{before}_c(\alpha_{i-1}(y))$, $x_r = \alpha_{r-1}(y)$이다. 특히 $\vec{x}$는 $y$에서 하나로 정해진다. 거꾸로 $(\star)$가 성립하면 $1 \le i < r$에서 $\alpha_{i-1}(y) = \operatorname{before}_c(\alpha_{i-1}(y))\, c\, \alpha_i(y)$이므로, 이것을 차례로 넣으면 $y$는 묶은 단어이다. 따라서 묶은 단어 전체는 $(\star)$를 만족하는 $y$ 전체이고, (7), (4)와 $A_i^* \in \mathsf{P}$($B$ 위의 언어로서. (6)에서 보였다)에 의해 $\mathsf{P}$에 속한다. $\operatorname{part}_i$는 "$(\star)$이면 $\operatorname{before}_c(\alpha_{i-1}(y))$($i = r$이면 $\alpha_{r-1}(y)$), 아니면 $\varepsilon$"이므로 (3)과 PF (4)에 의해 $\mathsf{FP}$의 원소이다.

(ii) $R \in \mathsf{P}$이면 이 언어는 "$y$가 묶은 단어이고 $R(\operatorname{part}_1(y), \dots, \operatorname{part}_r(y))$"인 $y$ 전체이므로 (i)과 (4)에 의해 $\mathsf{P}$에 속한다. 거꾸로 이 언어를 $K$라 하면 $R(\vec{x})$는 $\langle \vec{x} \rangle_c \in K$와 같으므로(묶은 단어가 $\vec{x}$를 정한다) (4)를 쓴다.

(iii) $f \in \mathsf{FP}$이면 이 함수는 "$y$가 묶은 단어이면 $f(\operatorname{part}_1(y), \dots, \operatorname{part}_r(y))$, 아니면 $\varepsilon$"이므로 (1), (3)에 의한다. 거꾸로 이 함수를 $f'$이라 하면 $f(\vec{x}) = f'(\langle \vec{x} \rangle_c)$이므로 (1)에 의한다.
:::

## 예시와 반례

:::example[두 번째 조각 꺼내기]
$A_1 = A_2 = A_3 = \{0, 1\}$이고 $c$를 쉼표로 합시다. $y = 01\mathtt{,}\mathtt{,}1$은 $(01, \varepsilon, 1)$을 묶은 단어입니다. $\alpha_1(y) = \mathtt{,}1$이고 $\operatorname{before}_c(\alpha_1(y)) = \varepsilon$이므로 둘째 조각은 $\varepsilon$입니다. $y = 01\mathtt{,}1$은 쉼표가 하나뿐이어서 세 단어를 묶은 꼴이 아니고, $\operatorname{part}_1, \operatorname{part}_2, \operatorname{part}_3$의 값이 모두 $\varepsilon$입니다.
:::

:::example[경우를 나누어 적은 함수]
"$x = y$이면 $x$, 아니면 $xy$"는 (3)에서 $m = 1$, $R_1 = \{(x, y) : x = y\}$, $g_1 = x$, $g_0 = xy$로 둔 것입니다. 세 재료가 모두 [[polynomial-time-function|다항 시간 함수]]의 (6)에 있으므로 이 함수는 $\mathsf{FP}$의 원소입니다.
:::

:::counterexample[값이 ε 인 것만으로는 꼴을 알 수 없다]
$\operatorname{part}_1(y) = \varepsilon$이라고 해서 $y$가 묶은 단어가 아닌 것은 아닙니다. $y = \mathtt{,}1$은 $(\varepsilon, 1)$을 묶은 단어이고 첫 조각이 정말로 $\varepsilon$입니다. 꼴이 맞는지는 (8)의 (i)에 있는, 묶은 단어 전체의 언어로 따로 물어야 합니다.
:::

:::counterexample[합성을 입력의 길이만큼 되풀이하면]
(1)은 정해 둔 개수의 함수를 합성할 때의 정리입니다. $g(z) = zz$는 $\mathsf{FP}$의 원소이고, $g$를 세 번 한 것도 그렇습니다. 그러나 $g$를 입력의 길이 $n$번 하면 길이가 $1$인 단어가 $2^n$글자가 되므로 [[polynomial-time-function|다항 시간 함수]]의 (1)에 어긋납니다. 되풀이하는 횟수가 입력에 따라 달라지면 길이를 따로 살펴야 합니다.
:::

## 확인 질문

:::check[R 과 S 가 P 에 속할 때 "R 과 S 가운데 정확히 하나만 성립한다"도 P 에 속할까요?]
그렇습니다. 이 관계는 $(R - S) \cup (S - R)$, 곧 $(R \cap (X - S)) \cup (S \cap (X - R))$이므로 (4)를 거듭 쓰면 됩니다. 또는 $\chi_R(\vec{x}) \ne \chi_S(\vec{x})$라고 적어 (4)의 마지막 문장과 여집합을 써도 됩니다.
:::

:::check[r = 1 이면 묶은 단어와 part₁ 은 무엇일까요?]
$\langle x \rangle_c = x$이고, $y \in B^*$가 묶은 단어인 것은 $y \in A_1^*$일 때입니다. $\operatorname{part}_1$은 $A_1^*$의 원소를 그대로 두고 다른 단어를 $\varepsilon$으로 보냅니다.
:::
