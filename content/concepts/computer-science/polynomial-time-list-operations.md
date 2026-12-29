---
title: 목록을 훑는 다항 시간 함수
title_en: Polynomial-Time Operations on Lists
aliases: [단어의 목록, 목록의 부호, 모으기, 유계 한정, 목록에서 찾기, 거르기, 겹 목록, list of words, bounded quantifier over a list, collecting values, filter]
kind: theorem
field: computer-science
msc: ["68Q15"]
level: undergrad
proof: full
summary: 단어 여러 개를 구분하는 글자로 끝맺어 한 단어로 적은 것을 목록이라 한다. 목록의 몇 번째 항을 읽고 고치고, 번호마다 또는 항마다 구한 값을 차례로 모으고, 조건에 맞는 항을 세고 찾고 고르는 일이 모두 다항 시간에 된다. 어떤 항에서, 또는 모든 항에서 다항 시간 관계가 성립하는지를 묻는 것도 다항 시간 관계이다.
requires: [polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, time-and-space-of-a-turing-machine, formal-language, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: afp-cook-levin
    loc: "Lists_Lists.thy:25 (Representation as symbol sequence), 612 (Appending an element), 821 (Computing the length), 1098 (Extracting the n-th element), 1516 (Finding the previous position of an element), 2209 (Checking containment in a list), 2895 (Extending with a list), 3035 (Lists of lists of numbers); Wellformed.thy:411 (A criterion for well-formed lists of lists), 1228 (Checking well-formedness for lists)"
    checked: original
    note: "출처도 구분하는 글자를 항마다 끝에 붙여 빈 목록과 빈 항 하나의 목록을 가르고, 목록의 이어 붙이기가 부호의 이어 붙이기가 되게 한다. 출처의 항은 이진 표기로 적은 수이고 이 항목의 항은 단어이다. 출처는 일마다 기계를 만들어 걸음 수를 세고, 이 항목은 재귀로 얻는다. 단어가 목록의 꼴인지 판정하는 Wellformed.thy 는 (1)의 (i)의 관계와 같은 일을 한다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Internal/PolyTimeLoops.lean:51 (foldl'), 91 (foldlWith); Complexity/Computability/Machines/Turing/MultiTape/Complexity/PolyTime/List.lean:176 (listAppend), 266 (filter), 297 (map), 340 (flatten), 396 (length), 433 (countPWith), 542 (anyWith), 550 (allWith), 601 (idxOf), 654 (listDropWithInput), 671 (listTakeWithInput), 680 (getElem?); Membership.lean:47 (decide_mem), EraseDupsBy.lean:39 (eraseDupsByWithInput)"
    checked: original
    note: "목록의 항을 차례로 읽으며 값을 고쳐 가는 함수를 다루는 정리이다. 이 항목은 목록의 번호에 대한 재귀로 같은 일을 한다. 뒤의 두 파일은 List.lean 과 같은 폴더에 있다. 이 세 파일의 정리는 (1)의 이어 붙이기와 항 꺼내기, 앞의 몇 항과 나머지, (3)의 항마다 바꾸기, (4)의 세기와 유계 한정, (5)의 첫 번째 자리, (6)의 거르기, (7)의 항인지 보기와 겹치는 항 지우기에 해당한다. 출처의 번호도 1 의 줄로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
다항 시간 함수, $\mathsf{FP}$, $\mathsf{P}$, 다항 시간 관계는 [[polynomial-time-function|다항 시간 함수]]의 것이고, 입력 알파벳과 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. $\operatorname{before}_c$, $\operatorname{after}_c$는 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 것, 단어와 $|y|_c$는 [[formal-language|언어와 언어의 연산]]의 것이다. $A$, $D$, $E$, $B_1, \dots, B_r$($r \ge 0$)는 입력 알파벳, $Y = B_1^* \times \cdots \times B_r^*$이고, $c$는 $A$의 원소가 아니며 $A_c = A \cup \{c\}$는 입력 알파벳이라 하자. 수 $i$를 단어 $1^i$으로 적는다.

**목록.** $m \ge 0$이고 $x_1, \dots, x_m \in A^*$일 때 $A_c$ 위의 단어
$$
[x_1, \dots, x_m]_c = x_1 c\, x_2 c \cdots x_m c
$$
를 $x_1, \dots, x_m$을 **항**으로 하고 $c$로 끝맺은 **목록**(list)이라 한다. $m$은 목록의 항의 개수이다. 항이 없는 **빈 목록**은 $\varepsilon$이고, 항이 $\varepsilon$ 하나인 목록은 $c$이다. $y \in A_c^*$에 대하여, $y$의 끝에서 마지막 $c$보다 뒤에 있는 글자를 모두 지운 단어를 $\operatorname{list}_c(y)$로 쓴다. $c$가 나오지 않으면 $\operatorname{list}_c(y) = \varepsilon$이다. 아래에서 목록이 아닌 $y \in A_c^*$의 항, 항의 개수란 $\operatorname{list}_c(y)$의 것을 뜻한다. 그래서 아래의 함수와 관계는 모든 $y \in A_c^*$에서 정해진다.

아래에서 $w \in E^*$, $y \in A_c^*$, $\vec{y} \in Y$이고, $y$의 항은 $x_1, \dots, x_m$이다. 아래의 값을 갖는 함수는 $\mathsf{FP}$의 원소이고 아래의 관계는 $\mathsf{P}$에 속한다.

1. (목록의 기본)
   - (i) $y$가 목록인 것은 정확히 $y = \varepsilon$이거나 $y$의 마지막 글자가 $c$일 때이다. 그때 $m$과 항은 $y$에서 하나로 정해진다. 관계 "$y$가 목록이다". 함수 $\operatorname{list}_c(y)$. $y$가 목록인 것은 정확히 $\operatorname{list}_c(y) = y$일 때이다.
   - (ii) 항의 개수 $1^m$. $m = |y|_c$이고 $m + |x_1| + \cdots + |x_m| = |\operatorname{list}_c(y)| \le |y|$이다.
   - (iii) $1 \le |w| \le m$이면 $x_{|w|}$이고 아니면 $\varepsilon$인 $\operatorname{item}_c(y, w)$.
   - (iv) 두 목록 $y$, $y'$의 항을 차례로 이은 목록은 $yy'$이고, 목록 $y$의 뒤에 항 $x$를 붙인 목록은 $yxc$이다.
   - (v) 처음 $\min(|w|, m)$개의 항의 목록 $\operatorname{takeL}_c(y, w)$와 나머지 항의 목록 $\operatorname{dropL}_c(y, w)$.
   - (vi) $z \in A^*$일 때, $1 \le |w| \le m$이면 $|w|$번째 항을 $z$로 바꾼 목록이고 아니면 $\operatorname{list}_c(y)$인 $\operatorname{putL}_c(y, w, z)$.
2. (모으기) $g$가 $D^*$에 값을 갖는 $\mathsf{FP}$의 원소라 하자.
   - (i) $g : \{1\}^* \times Y \to D^*$이면, $g(1^0, \vec{y})\, g(1^1, \vec{y}) \cdots g(1^{|w|-1}, \vec{y})$. $w = \varepsilon$이면 $\varepsilon$이다.
   - (ii) (두 겹) $e : \{1\}^* \times Y \to \{1\}^*$가 $\mathsf{FP}$의 원소이고 $g : \{1\}^* \times \{1\}^* \times Y \to D^*$이면, $i < |w|$, $j < |e(1^i, \vec{y})|$인 쌍 $(i, j)$를 $i$가 작은 것부터, $i$가 같으면 $j$가 작은 것부터 늘어놓고 $g(1^i, 1^j, \vec{y})$를 차례로 이은 단어.
   - (iii) (여러 겹) $s \ge 1$이고 $1 \le l \le s$에서 $e_l : (\{1\}^*)^{l-1} \times Y \to \{1\}^*$, 그리고 $g : (\{1\}^*)^s \times Y \to D^*$가 $\mathsf{FP}$의 원소이면, 모든 $l$에서 $i_l < |e_l(1^{i_1}, \dots, 1^{i_{l-1}}, \vec{y})|$인 $(i_1, \dots, i_s)$를 앞의 번호부터 견주어 작은 순서로 늘어놓고 $g(1^{i_1}, \dots, 1^{i_s}, \vec{y})$를 차례로 이은 단어.
   - (iv) $c \notin D$이고 $D \cup \{c\}$가 입력 알파벳이면, (i)–(iii)에서 이어 붙이는 대신 그 값들을 차례로 항으로 하는, $c$로 끝맺은 목록.
3. (항마다 바꾸기) $g : A^* \times \{1\}^* \times Y \to D^*$가 $\mathsf{FP}$의 원소이면 $g(x_1, 1^1, \vec{y}) \cdots g(x_m, 1^m, \vec{y})$. $c' \notin D$이고 $D \cup \{c'\}$이 입력 알파벳이면 목록 $[g(x_1, 1^1, \vec{y}), \dots, g(x_m, 1^m, \vec{y})]_{c'}$.
4. (세기와 유계 한정)
   - (i) $R \subseteq \{1\}^* \times Y$가 $\mathsf{P}$에 속하면, $R(1^i, \vec{y})$이고 $0 \le i < |w|$인 $i$의 개수를 적은 단어 $1^{\text{개수}}$. 관계 "$R(1^i, \vec{y})$인 $i < |w|$가 있다"와 "모든 $i < |w|$에서 $R(1^i, \vec{y})$".
   - (ii) $R \subseteq A^* \times \{1\}^* \times Y$가 $\mathsf{P}$에 속하면, $R(x_i, 1^i, \vec{y})$이고 $1 \le i \le m$인 $i$의 개수를 적은 단어 $1^{\text{개수}}$. 관계 "$R(x_i, 1^i, \vec{y})$인 $1 \le i \le m$이 있다"와 "$1 \le i \le m$인 모든 $i$에서 $R(x_i, 1^i, \vec{y})$".
   - (iii) $w = \varepsilon$이거나 $m = 0$이면 "있다"는 거짓이고 "모든"은 참이며 개수는 $0$이다.
5. (첫 번째와 가장 큰 것) $R$은 (4)의 (i) 또는 (ii)의 것이다.
   - (i) $R(1^i, \vec{y})$인 $i < |w|$가 있으면 그 가운데 가장 작은 $i$의 $1^i$이고, 없으면 $1^{|w|}$인 함수.
   - (ii) $R(x_i, 1^i, \vec{y})$인 $1 \le i \le m$이 있으면 그 가운데 가장 작은 $i$의 $1^i$이고, 없으면 $\varepsilon$인 함수. 그 $i$에서 $x_i$이고 없으면 $\varepsilon$인 함수.
   - (iii) $|x_1|, \dots, |x_m|$ 가운데 가장 큰 수 $M$의 $1^M$. $m = 0$이면 $M = 0$으로 정한다.
6. (거르기) $R$이 (4)의 (ii)의 것일 때, $R(x_i, 1^i, \vec{y})$인 항 $x_i$만 원래 순서대로 남긴 목록.
7. (항 견주기) $x \in A^*$, $y' \in A_c^*$라 하자.
   - (i) $x$가 $y$의 항이다.
   - (ii) $y$의 항이 서로 다르다. 곧 $1 \le i < j \le m$이면 $x_i \ne x_j$이다.
   - (iii) $y$의 항이 모두 $y'$의 항이다. $y$와 $y'$의 항 전체의 집합이 같다.
   - (iv) $y$에서, 앞에 같은 항이 있는 항을 모두 지운 목록.
8. (겹 목록) $c' \notin A_c$이고 $A_c \cup \{c'\}$이 입력 알파벳이라 하자. $c$로 끝맺은 목록들을 항으로 하고 $c'$으로 끝맺은 목록에는 (1)–(7)을 $A$ 대신 $A_c$, $c$ 대신 $c'$으로 쓸 수 있다. "$c'$으로 끝맺은 목록이고 항이 모두 $c$로 끝맺은 목록이다"는 $\mathsf{P}$에 속하고, 그런 목록에서 $c'$을 모두 지우면 항인 목록들을 차례로 이은 목록이 된다. 지우는 함수는 $\mathsf{FP}$의 원소이다.
:::

:::english
Polynomial-time functions, $\mathsf{FP}$, $\mathsf{P}$ and polynomial-time relations are as in "polynomial-time functions"; input alphabets and numbers are as in "time and space of a Turing machine". $\operatorname{before}_c$ and $\operatorname{after}_c$ are as in "closure properties of polynomial-time functions", words and $|y|_c$ as in "languages and operations on languages". Let $A$, $D$, $E$, $B_1, \dots, B_r$ ($r \ge 0$) be input alphabets and $Y = B_1^* \times \cdots \times B_r^*$; let $c$ be no element of $A$ and let $A_c = A \cup \{c\}$ be an input alphabet. A number $i$ is written as the word $1^i$.

**Lists.** For $m \ge 0$ and $x_1, \dots, x_m \in A^*$ the word
$$
[x_1, \dots, x_m]_c = x_1 c\, x_2 c \cdots x_m c
$$
over $A_c$ is called the **list** with **items** $x_1, \dots, x_m$, terminated by $c$. The number $m$ is the number of items. The **empty list**, without items, is $\varepsilon$, and the list whose only item is $\varepsilon$ is $c$. For $y \in A_c^*$ we write $\operatorname{list}_c(y)$ for $y$ with all letters after its last $c$ deleted. If $c$ does not occur, $\operatorname{list}_c(y) = \varepsilon$. Below, the items and the number of items of a $y \in A_c^*$ that is not a list mean those of $\operatorname{list}_c(y)$. Hence the functions and relations below are defined for all $y \in A_c^*$.

Below, $w \in E^*$, $y \in A_c^*$, $\vec{y} \in Y$, and the items of $y$ are $x_1, \dots, x_m$. The functions with the values below are in $\mathsf{FP}$ and the relations below are in $\mathsf{P}$.

1. (Basics of lists)
   - (i) $y$ is a list exactly when $y = \varepsilon$ or the last letter of $y$ is $c$. Then $m$ and the items are determined by $y$. The relation "$y$ is a list". The function $\operatorname{list}_c(y)$. The word $y$ is a list exactly when $\operatorname{list}_c(y) = y$.
   - (ii) The number of items $1^m$. We have $m = |y|_c$ and $m + |x_1| + \cdots + |x_m| = |\operatorname{list}_c(y)| \le |y|$.
   - (iii) $\operatorname{item}_c(y, w)$, which is $x_{|w|}$ if $1 \le |w| \le m$ and $\varepsilon$ otherwise.
   - (iv) The list of the items of a list $y$ followed by those of a list $y'$ is $yy'$, and the list $y$ with an item $x$ appended is $yxc$.
   - (v) The list $\operatorname{takeL}_c(y, w)$ of the first $\min(|w|, m)$ items and the list $\operatorname{dropL}_c(y, w)$ of the remaining items.
   - (vi) For $z \in A^*$, $\operatorname{putL}_c(y, w, z)$, which is the list with the $|w|$-th item replaced by $z$ if $1 \le |w| \le m$, and $\operatorname{list}_c(y)$ otherwise.
2. (Collecting) Let $g$ be an element of $\mathsf{FP}$ with values in $D^*$.
   - (i) If $g : \{1\}^* \times Y \to D^*$: $g(1^0, \vec{y})\, g(1^1, \vec{y}) \cdots g(1^{|w|-1}, \vec{y})$. For $w = \varepsilon$ it is $\varepsilon$.
   - (ii) (Two levels) If $e : \{1\}^* \times Y \to \{1\}^*$ is in $\mathsf{FP}$ and $g : \{1\}^* \times \{1\}^* \times Y \to D^*$: the word obtained by arranging the pairs $(i, j)$ with $i < |w|$, $j < |e(1^i, \vec{y})|$ by increasing $i$ and, for equal $i$, by increasing $j$, and joining the $g(1^i, 1^j, \vec{y})$ in this order.
   - (iii) (Several levels) If $s \ge 1$ and $e_l : (\{1\}^*)^{l-1} \times Y \to \{1\}^*$ for $1 \le l \le s$ and $g : (\{1\}^*)^s \times Y \to D^*$ are in $\mathsf{FP}$: the word obtained by arranging the $(i_1, \dots, i_s)$ with $i_l < |e_l(1^{i_1}, \dots, 1^{i_{l-1}}, \vec{y})|$ for all $l$ in increasing order, comparing earlier indices first, and joining the $g(1^{i_1}, \dots, 1^{i_s}, \vec{y})$ in this order.
   - (iv) If $c \notin D$ and $D \cup \{c\}$ is an input alphabet: the list terminated by $c$ whose items are those values in the same order, instead of their concatenation in (i)–(iii).
3. (Changing every item) If $g : A^* \times \{1\}^* \times Y \to D^*$ is in $\mathsf{FP}$: $g(x_1, 1^1, \vec{y}) \cdots g(x_m, 1^m, \vec{y})$. If $c' \notin D$ and $D \cup \{c'\}$ is an input alphabet: the list $[g(x_1, 1^1, \vec{y}), \dots, g(x_m, 1^m, \vec{y})]_{c'}$.
4. (Counting and bounded quantifiers)
   - (i) If $R \subseteq \{1\}^* \times Y$ is in $\mathsf{P}$: the word $1^{\text{number}}$ for the number of $i$ with $0 \le i < |w|$ and $R(1^i, \vec{y})$. The relations "there is $i < |w|$ with $R(1^i, \vec{y})$" and "$R(1^i, \vec{y})$ for all $i < |w|$".
   - (ii) If $R \subseteq A^* \times \{1\}^* \times Y$ is in $\mathsf{P}$: the word $1^{\text{number}}$ for the number of $i$ with $1 \le i \le m$ and $R(x_i, 1^i, \vec{y})$. The relations "there is $1 \le i \le m$ with $R(x_i, 1^i, \vec{y})$" and "$R(x_i, 1^i, \vec{y})$ for all $1 \le i \le m$".
   - (iii) If $w = \varepsilon$ or $m = 0$, respectively, "there is" is false, "for all" is true, and the number is $0$.
5. (The first and the largest) Let $R$ be as in (4)(i) or (4)(ii).
   - (i) The function with value $1^i$ for the least $i < |w|$ with $R(1^i, \vec{y})$ if there is one, and $1^{|w|}$ otherwise.
   - (ii) The function with value $1^i$ for the least $1 \le i \le m$ with $R(x_i, 1^i, \vec{y})$ if there is one, and $\varepsilon$ otherwise. The function with value $x_i$ for that $i$, and $\varepsilon$ if there is none.
   - (iii) $1^M$ for the largest number $M$ among $|x_1|, \dots, |x_m|$. For $m = 0$ we put $M = 0$.
6. (Filtering) For $R$ as in (4)(ii), the list keeping, in the original order, only the items $x_i$ with $R(x_i, 1^i, \vec{y})$.
7. (Comparing items) Let $x \in A^*$ and $y' \in A_c^*$.
   - (i) $x$ is an item of $y$.
   - (ii) The items of $y$ are distinct, that is, $x_i \ne x_j$ for $1 \le i < j \le m$.
   - (iii) All items of $y$ are items of $y'$. The sets of all items of $y$ and of $y'$ are equal.
   - (iv) The list $y$ with every item deleted that has an equal item before it.
8. (Lists of lists) Let $c' \notin A_c$ and let $A_c \cup \{c'\}$ be an input alphabet. To lists terminated by $c'$ whose items are lists terminated by $c$, (1)–(7) apply with $A_c$ in place of $A$ and $c'$ in place of $c$. The relation "it is a list terminated by $c'$ and all its items are lists terminated by $c$" is in $\mathsf{P}$, and deleting every $c'$ from such a list gives the list obtained by joining the lists that are its items in order. The deleting function is in $\mathsf{FP}$.
:::

## 직관

장보기 쪽지를 한 줄로 적어 봅시다. "우유, 달걀, 빵,"처럼 물건마다 뒤에 쉼표를 찍으면, 쉼표의 개수가 곧 물건의 개수입니다. 아무것도 살 것이 없으면 빈 종이입니다. 쉼표를 물건 **사이**에만 찍으면 빈 종이가 "살 것이 없다"인지 "이름이 비어 있는 물건 하나"인지 알 수 없습니다. 그래서 목록은 항마다 끝에 $c$를 붙입니다.

쪽지를 들고 하는 일은 몇 가지뿐입니다. 셋째 물건을 읽고, 물건마다 값을 적고, 만 원이 넘는 것이 있는지 보고, 그런 것이 몇 개인지 세고, 그런 것만 골라 새 쪽지에 적습니다. 모두 목록을 처음부터 끝까지 한 번 훑으며 할 수 있습니다. 한 항에서 하는 일이 다항 시간에 되면, 항의 개수는 목록의 길이를 넘지 않으므로 전체도 다항 시간에 됩니다.

증명의 중심은 (2)의 모으기입니다. 번호 $0, 1, 2, \dots$마다 값을 구해 이어 붙이는 것인데, 나머지가 거의 모두 여기에서 나옵니다. 세기는 조건이 맞을 때마다 $1$을 하나씩 모으는 것이고, "있다"는 센 결과가 $0$이 아니라는 것이며, "모든"은 센 결과가 전체와 같다는 것입니다.

예를 들어 $m$개의 꼭짓점 사이의 관계를 $0$과 $1$의 표로 적으려면, $i$와 $j$가 관계가 있을 때 $1$, 없을 때 $0$을 값으로 하는 함수를 두 겹으로 모으면 됩니다. 안쪽 번호가 가는 범위는 바깥 번호에 따라 달라져도 됩니다. $j < i$인 쌍만 모으면 삼각형 모양의 표가 됩니다.

번호를 이진 표기가 아니라 $1^i$으로 적는다는 것이 중요합니다. (4)의 한정은 $i < |w|$, 곧 입력의 길이보다 작은 번호에 대한 것입니다. 길이가 $n$인 단어 전체에 대한 한정처럼 후보가 $2^n$개인 것은 이 정리로 다룰 수 없습니다.

## 증명

:::idea
모으기는 번호를 적은 단어 $w$에 대한 재귀 한 번이다. 항을 꺼내는 함수만 따로 만들면, 목록에 대한 말은 모두 번호 $i < m$에 대한 말로 바뀐다.
:::

:::hint
앞의 항들을 떼는 일은 $\operatorname{after}_c$를 되풀이하는 것이다.
:::

:::hint
가장 작은 $i$는 "$0, \dots, i$에서 모두 성립하지 않는다"를 만족하는 $i$의 개수와 같다.
:::

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 이미 $\mathsf{FP}$의 원소, $\mathsf{P}$에 속한다고 보인 것을 합성하고 경우를 나누고 논리 연산으로 잇는 것은 CL (1)–(4)에 의하며, 이것을 다시 적지 않는다. 재귀의 식이 뜻한 함수를 준다는 것은 재귀하는 단어의 길이에 대한 [[mathematical-induction|귀납법]]이다. $c$는 어느 항에도 나오지 않는다.

**(1)** (i) 목록은 $m = 0$이면 $\varepsilon$, $m \ge 1$이면 $c$로 끝난다. 거꾸로 $c$로 끝나는 단어는 나오는 $c$의 바로 앞까지씩 끊으면 목록이고, 항에 $c$가 나오지 않으므로 끊는 방법은 이것뿐이다. $\operatorname{list}_c$는 $f(\varepsilon) = \varepsilon$, $f(xc) = xc$, $a \ne c$에서 $f(xa) = f(x)$인 재귀로 정해지고 길이는 $|x|$ 이하이므로 BR (1)에 의해 $\mathsf{FP}$의 원소이다. $y$가 목록이라는 것은 $\operatorname{list}_c(y) = y$이다.

(ii) $c$는 항마다 하나씩 있으므로 $m = |y|_c$이고 BF (1)의 (iv)이다. 길이의 식은 길이의 합이다.

(v) $\operatorname{dropL}_c$는 $w$에 대한 재귀 $f(y, \varepsilon) = \operatorname{list}_c(y)$, $f(y, wa) = \operatorname{after}_c(f(y, w))$로 정해진다. CL (7)에 의해 재료가 $\mathsf{FP}$의 원소이고, 항이 하나 이상인 목록에 $\operatorname{after}_c$를 하면 첫 항이 지워지며 $\operatorname{after}_c(\varepsilon) = \varepsilon$이다. 길이는 $|y|$ 이하이므로 BR (1)에 의한다. $\operatorname{takeL}_c(y, w)$는 $\operatorname{list}_c(y)$에서 끝의 $\operatorname{dropL}_c(y, w)$를 뗀 것이므로 BF (2)의 (iii)과 (3)의 (i)로 얻는다.

(iii) $1 \le |w| \le m$이면 $\operatorname{item}_c(y, w) = \operatorname{before}_c(\operatorname{dropL}_c(y, w^-))$이다. $w^-$는 $w$에서 마지막 글자를 지운 단어이다(BF (1)의 (ii)). 조건은 BF (4)의 (i)과 (ii)에 의해 $\mathsf{P}$에 속한다. 값이 $A^*$의 원소이므로 PF (4)에 의해 $A^*$로 가는 함수로 본다.

(iv) 정의에서 나온다. (vi) $1 \le |w| \le m$이면 $\operatorname{takeL}_c(y, w^-)\, z c \operatorname{dropL}_c(y, w)$이다.

**(2)** (i) $w$에 대한 재귀 $G(\varepsilon, \vec{y}) = \varepsilon$, $G(wa, \vec{y}) = G(w, \vec{y})\, g(1^{|w|}, \vec{y})$로 정해진다. PF (1)에 의해 다항 상한 $P$가 있어 $|g(1^{|w|}, \vec{y})| \le P(|w| + |\vec{y}|)$이므로 BR (4)의 (i)과 BR (1)에 의해 $\mathsf{FP}$의 원소이다.

(iii) $s$에 대한 귀납법이다. $s = 1$이면 (i)에서 $w = e_1(\vec{y})$로 둔 것이다. $s \ge 2$이면 $g'(1^{i_1}, \dots, 1^{i_{s-1}}, \vec{y})$를, $j = 0, 1, \dots$의 차례로 $j < |e_s(1^{i_1}, \dots, 1^{i_{s-1}}, \vec{y})|$인 $j$에서 $g(1^{i_1}, \dots, 1^{i_{s-1}}, 1^j, \vec{y})$를 이은 단어라 한다. (i)을 매개변수 $(1^{i_1}, \dots, 1^{i_{s-1}}, \vec{y})$로 쓰고 $w$에 $e_s$의 값을 넣으면 $g' \in \mathsf{FP}$이다. 구하는 단어는 $g'$과 $e_1, \dots, e_{s-1}$로 만든 것이므로 귀납 가정에 의한다. (ii)는 매개변수에 $w$를 더하고 $s = 2$, $e_1 = 1^{|w|}$, $e_2 = e$로 둔 것이다.

(iv) $g$ 대신 $g$의 값 뒤에 $c$를 붙인 함수를 쓴다.

**(3)** 매개변수를 $(y, \vec{y})$로, $w = 1^m$으로 하고 $g'(1^i, y, \vec{y}) = g(\operatorname{item}_c(y, 1^{i+1}), 1^{i+1}, \vec{y})$에 (2)의 (i)과 (iv)를 쓴다.

**(4)** (i) $R(1^i, \vec{y})$이면 $1$, 아니면 $\varepsilon$인 함수에 (2)의 (i)을 쓰면 개수를 적은 단어 $z$를 얻는다. "있다"는 $z \ne \varepsilon$이고 "모든"은 $z = 1^{|w|}$이다. (ii) 매개변수를 $(y, \vec{y})$로, $w = 1^m$으로 하고 관계 $R(\operatorname{item}_c(y, 1^{i+1}), 1^{i+1}, \vec{y})$에 (i)을 쓴다. (iii) $z = \varepsilon = 1^0$이다.

**(5)** (i) $R'(1^i, \vec{y})$를 "모든 $j < i + 1$에서 $R(1^j, \vec{y})$가 성립하지 않는다"라 하면 (4)의 (i)에 의해 $\mathsf{P}$에 속한다. $R$을 만족하는 가장 작은 $i_0 < |w|$가 있으면 $R'(1^i, \vec{y})$인 $i < |w|$는 $0, \dots, i_0 - 1$이므로 $i_0$개이고, 없으면 $|w|$개이다. 따라서 구하는 값은 $R'$을 만족하는 $i < |w|$의 개수를 적은 단어이다. (ii) (4)의 (ii)에서와 같이 옮겨 (i)을 쓰면 가장 작은 번호에서 $1$을 뺀 $1^{i-1}$ 또는 $1^m$을 얻는다. $1^m$이면 $\varepsilon$, 아니면 $1$을 하나 붙인다. 항은 $\operatorname{item}_c$로 꺼내며, 번호가 $\varepsilon$이면 값이 $\varepsilon$이다. (iii) $M$은 "$y$의 모든 항 $x_i$에서 $|x_i| \le j$"인 가장 작은 수 $j$이고, (1)의 (ii)에 의해 $M \le |y|$이다. BF (4)의 (i)과 (4)의 (ii)에 의해 이 관계는 $\mathsf{P}$에 속하므로 (i)을 길이 $|y| + 1$인 $w$로 쓴다.

**(6)** $R(x, 1^i, \vec{y})$이면 $xc$, 아니면 $\varepsilon$인 함수에 (3)을 쓴다.

**(7)** (i) "$x_i = x$인 $i$가 있다"이고 (4)의 (ii)에 의한다. (iii) "$y$의 모든 항이 $y'$의 항이다"는 (i)과 (4)의 (ii)에 의하고, 집합이 같다는 것은 양쪽으로 성립한다는 것이다. (iv) $R(x, 1^i, y)$를 "$x$가 $\operatorname{takeL}_c(y, (1^i)^-)$의 항이 아니다"로 두고 (6)을 $\vec{y} = y$로 쓴다. (ii) 항이 서로 다른 것은 정확히 (iv)에서 지워지는 항이 없을 때, 곧 (iv)의 값이 $\operatorname{list}_c(y)$일 때이다.

**(8)** $A_c$는 입력 알파벳이고 $c' \notin A_c$이므로 (1)–(7)의 가정이 성립한다. 관계는 (1)의 (i)과 (4)의 (ii)에 의한다. $c'$을 $\varepsilon$으로 보내고 다른 글자를 그대로 두는 준동형은 BF (1)의 (iii)에 의해 $\mathsf{FP}$의 원소이고, 목록들을 차례로 이은 것이 목록이라는 것은 (1)의 (iv)이다.
:::

## 예시와 반례

:::example[빈 항이 있는 목록]
$c = \#$이고 $A = \{0, 1\}$이라 합시다. $y = 01\#\#1\#$은 항이 $01, \varepsilon, 1$인 목록입니다. $\operatorname{item}_\#(y, 1^2) = \varepsilon$이고 $\operatorname{item}_\#(y, 1^4) = \varepsilon$입니다. 앞의 것은 둘째 항이 정말 $\varepsilon$이라서, 뒤의 것은 넷째 항이 없어서 나온 값입니다. 둘을 가르려면 항의 개수 $1^3$과 견주어야 합니다. $\operatorname{putL}_\#(y, 1^2, 00) = 01\#00\#1\#$입니다.
:::

:::example[대각선만 1 인 표]
$g(1^i, 1^j)$를 $i = j$이면 $1$, 아니면 $0$으로 두고 $i, j < 3$에서 두 겹으로 모으면 $100010001$입니다. 줄마다 끊어 읽으면 대각선에만 $1$이 있는 $3$줄 $3$칸의 표입니다. $j < i$인 쌍만 모으고 싶으면 (2)의 (ii)에서 $e(1^i) = 1^i$으로 둡니다. $i = 0, 1, 2$에서 $0$개, $1$개, $2$개가 모입니다.
:::

:::counterexample[목록이 아닌 단어]
$y = 01\#1$은 $\#$으로 끝나지 않으므로 목록이 아닙니다. 이 항목의 함수들은 뒤의 $1$을 버리고 $01\#$로 읽습니다. 그래서 $y$의 항의 개수는 $1$입니다. 부호로 쓸 때는 (1)의 (i)로 목록인지를 먼저 물어, 꼴이 틀린 단어를 따로 걸러야 합니다.
:::

:::counterexample[이진 표기로 적은 범위]
"$i^2 = \operatorname{val}(x)$인 $i < \operatorname{val}(x)$가 있다"처럼 이진 표기로 적은 수까지 번호가 가면 (4)를 쓸 수 없습니다. (4)에서 번호는 단어의 **길이**보다 작습니다. $|x| = 100$이어도 $\operatorname{val}(x)$는 $2^{99}$ 이상일 수 있어서, $1^{\operatorname{val}(x)}$을 적는 것부터 다항 시간에 되지 않습니다. 이 관계가 $\mathsf{P}$에 속하지 않는다는 뜻은 아니고, 이 방법으로는 보일 수 없다는 뜻입니다.
:::

## 확인 질문

:::check[목록 y 의 항 가운데 가장 긴 것 하나를 주는 함수가 다항 시간 함수라는 것을 보여 볼까요?]
(5)의 (iii)으로 가장 큰 길이 $M$을 $1^M$으로 구하고, $|x_i| = M$인 첫 항을 (5)의 (ii)로 꺼내면 됩니다. 가장 긴 항이 여럿이면 맨 앞의 것이 나오고, 빈 목록이면 $\varepsilon$이 나옵니다.
:::

:::check[두 목록 y, y′ 의 항의 개수가 같을 때, 같은 번호의 항끼리 이은 목록 [x₁x′₁, …, xₘx′ₘ] 을 어떻게 얻을까요?]
(3)에서 매개변수를 $y'$으로 두고 $g(x, 1^i, y') = x \operatorname{item}_c(y', 1^i)$로 하면 됩니다. 항의 번호 $1^i$을 $g$에 함께 넣어 둔 까닭이 이런 데 있습니다.
:::
