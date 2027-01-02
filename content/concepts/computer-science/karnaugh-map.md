---
title: 카르노 맵
title_en: Karnaugh Maps
aliases: [카르노 도표, 카르노 지도, 카르노도, Karnaugh map, K-map]
kind: theorem
field: computer-science
msc: ["06E30", "94C11"]
level: undergrad
summary: 변수가 셋이나 넷인 불 함수의 값을 00, 01, 11, 10의 차례로 줄을 세운 표에 적는다. 가장자리가 이어진 것으로 보면 부분정육면체는 정확히 변의 길이가 1, 2, 4인 직사각형이고, 그래서 주항을 눈으로 찾을 수 있다.
requires: [cartesian-product, function, number-of-elements-is-unique, set, set-operations, subset, boolean-function, boolean-term-and-implicant, prime-implicant, minimal-sum-of-products, essential-prime-implicant]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.6절, 예 다음의 글 The minterm normal form is a first step …, S136.xml:140"
    checked: original
    note: "출처는 변수가 셋보다 많을 때 쓰는 가장 편리한 방법으로 카르노 맵의 이름을 들고 다른 책과 웹 문서를 가리킨다. 표를 만드는 법과 (1)–(4)의 진술과 증명은 이 사이트가 적은 것이다."
  - ref: udovenko-denseqmc
    loc: "2절 Definitions and notation, 정의 1–3, PDF 4쪽"
    checked: original
    note: "(3)과 (4)가 표의 말로 옮기는 항, 함축항, 주항의 정의가 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
항, 점, 부분정육면체 $Q(s)$, 글자 수, ${*}$의 개수 $\operatorname{st}(s)$, 함축항은 [[boolean-term-and-implicant|곱항과 함축항]], 주항은 [[prime-implicant|주항]], 곱의 합은 [[minimal-sum-of-products|곱의 합으로 쓴 최소식]]의 것이다.

**줄의 차례.** $\{0, 1\}^2$의 네 점을
$$
\begin{aligned}
&\gamma_1 = 00,\quad \gamma_2 = 01, \\
&\gamma_3 = 11,\quad \gamma_4 = 10
\end{aligned}
$$
의 차례로 늘어놓고, $\gamma_4$ 다음에 다시 $\gamma_1$이 오는 것으로 본다. 곧 $\gamma_1$과 $\gamma_2$, $\gamma_2$와 $\gamma_3$, $\gamma_3$과 $\gamma_4$, $\gamma_4$와 $\gamma_1$이 **이웃**이다.

**카르노 맵.** $n = 3$이면 행이 둘, 열이 넷인 표를 만들고 행에 $x_1$의 값 $0$, $1$을, 열에 $x_2 x_3$의 값 $\gamma_1, \dots, \gamma_4$를 차례로 붙인다. $n = 4$이면 행이 넷, 열이 넷인 표를 만들고 행에 $x_1 x_2$의 값, 열에 $x_3 x_4$의 값으로 $\gamma_1, \dots, \gamma_4$를 차례로 붙인다. 행과 열에 붙은 값을 이어 적으면 칸마다 점이 하나씩 놓인다. $n$변수 [[boolean-function|불 함수]] $f$의 **카르노 맵**(Karnaugh map)은 이 표의 점 $a$의 칸에 $f(a)$를 적은 것이다.

**직사각형.** 네 줄에서 한 줄, 이웃한 두 줄, 또는 네 줄 전체를 **묶음**이라 한다. 행이 둘뿐이면 한 행 또는 두 행 전체를 묶음이라 한다. 행의 묶음 하나와 열의 묶음 하나가 만나는 칸 전체의 집합을 **직사각형**이라 한다. 넷째 줄과 첫째 줄도 이웃이므로 직사각형은 표의 가장자리를 넘어 이어질 수 있다.

$n$이 $3$ 또는 $4$일 때 다음이 성립한다. 칸과 그 칸에 놓인 점을 같은 것으로 본다.

1. (이웃) $\gamma_1, \dots, \gamma_4$ 가운데 서로 다른 둘이 이웃인 것은 정확히 두 점이 꼭 한 자리만 다를 때이다.
2. (한 방향) 두 변수 항 $u$의 부분정육면체 $Q(u)$는 모두 아홉 개이고, 이들은 정확히 네 줄 $\gamma_1, \dots, \gamma_4$의 묶음 아홉 개이다.
3. (부분정육면체는 직사각형) 칸의 집합이 어떤 항 $s$의 $Q(s)$인 것은 정확히 그것이 직사각형일 때이다. 직사각형은 $n = 3$이면 $27$개, $n = 4$이면 $81$개이다. 칸이 $2^k$개($0 \le k \le n$)인 직사각형에 대응하는 항의 글자 수는 $n - k$이다.
4. (함축항과 주항) $f$의 함축항은 $1$만 적힌 직사각형에 대응하고, 주항은 그런 직사각형 가운데 그것을 포함하는 더 큰 것이 없는 것에 대응한다. 곱의 합 $E$가 $f$를 나타내는 것은 정확히, $E$의 항에 대응하는 직사각형들에 $0$이 적힌 칸이 없고 $1$이 적힌 칸이 모두 들어 있을 때이다.
:::

:::english
Terms, points, subcubes $Q(s)$, the number of literals, the number $\operatorname{st}(s)$ of symbols ${*}$, implicants, prime implicants and sums of products are as defined earlier.

**Order of the lines.** List the four points of $\{0, 1\}^2$ in the order
$$
\begin{aligned}
&\gamma_1 = 00,\quad \gamma_2 = 01, \\
&\gamma_3 = 11,\quad \gamma_4 = 10,
\end{aligned}
$$
and regard $\gamma_1$ as coming again after $\gamma_4$. Thus $\gamma_1$ and $\gamma_2$, $\gamma_2$ and $\gamma_3$, $\gamma_3$ and $\gamma_4$, $\gamma_4$ and $\gamma_1$ are **neighbours**.

**Karnaugh maps.** For $n = 3$ make a table with two rows and four columns; label the rows by the values $0$, $1$ of $x_1$ and the columns by the values $\gamma_1, \dots, \gamma_4$ of $x_2 x_3$, in this order. For $n = 4$ make a table with four rows and four columns; label the rows by the values of $x_1 x_2$ and the columns by the values of $x_3 x_4$, both in the order $\gamma_1, \dots, \gamma_4$. Writing the labels of row and column one after the other places exactly one point in every cell. The **Karnaugh map** of a Boolean function $f$ of $n$ variables is this table with $f(a)$ written in the cell of the point $a$.

**Rectangles.** Among four lines, a single line, two neighbouring lines, or all four lines are called a **block**. If there are only two rows, a single row or both rows are called a block. The set of all cells in which a block of rows meets a block of columns is called a **rectangle**. Since the fourth and the first line are also neighbours, a rectangle may continue across the edge of the table.

Let $n$ be $3$ or $4$. The following hold, where a cell is identified with the point placed in it.

1. (Neighbours) Two different points among $\gamma_1, \dots, \gamma_4$ are neighbours exactly when they differ in exactly one position.
2. (One direction) There are nine subcubes $Q(u)$ of terms $u$ in two variables, and they are exactly the nine blocks of the four lines $\gamma_1, \dots, \gamma_4$.
3. (Subcubes are rectangles) A set of cells is $Q(s)$ for some term $s$ exactly when it is a rectangle. There are $27$ rectangles for $n = 3$ and $81$ for $n = 4$. The term corresponding to a rectangle with $2^k$ cells, $0 \le k \le n$, has $n - k$ literals.
4. (Implicants and prime implicants) The implicants of $f$ correspond to the rectangles containing only $1$s, and the prime implicants to those of these rectangles that are not contained in a larger one. A sum of products $E$ represents $f$ exactly when the rectangles corresponding to the terms of $E$ contain no cell with $0$ and together contain all cells with $1$.
:::

## 직관

값이 $1$인 점을 눈으로 묶어 주항을 찾고 싶습니다. 한 자리만 다른 점이 표에서 늘 이웃해 있다면 좋겠습니다. 수의 크기대로 $00$, $01$, $10$, $11$로 늘어놓으면 가운데의 $01$과 $10$이 두 자리나 다릅니다. 뒤의 둘을 맞바꾸어 $00$, $01$, $11$, $10$으로 놓으면 이웃한 둘은 모두 한 자리만 다르고, 끝의 $10$과 처음의 $00$도 한 자리만 다릅니다. 그래서 표의 오른쪽 끝과 왼쪽 끝, 아래쪽 끝과 위쪽 끝을 이어진 것으로 봅니다. 가로로 말아 원통을 만들고 다시 양 끝을 이어 붙인 표를 떠올리면 됩니다.

항의 글자를 행의 것과 열의 것으로 나누면 (3)이 보입니다. ${*}0{*}0$의 앞 두 자리 ${*}0$은 행을 고르고, 뒤 두 자리 ${*}0$은 열을 고릅니다. 고른 행과 고른 열이 만나는 곳이 부분정육면체입니다.

쓰는 법은 간단합니다. $1$이 적힌 칸마다 그것을 포함하는, $1$만 든 직사각형을 더 키울 수 없을 때까지 키웁니다. 칸의 수는 $1$, $2$, $4$, $8$, $16$ 가운데 하나여야 합니다. 큰 직사각형일수록 글자가 적습니다. 그런 다음 되도록 적은 수의 직사각형으로 $1$을 모두 덮습니다. 직사각형끼리 겹쳐도 됩니다. 변수가 많거나 빠뜨리지 않았는지 확실히 하려면 [[quine-mccluskey-method|콰인–매클러스키 방법]]을 씁니다.

:::figure{name="karnaugh-map" alt="변수가 넷인 카르노 맵. 네 귀퉁이와 가운데 네 칸에 1이 있다. 주항 ∗0∗0의 직사각형인 네 귀퉁이의 칸이 칠해져 있고, 그 테두리는 표의 가장자리 쪽이 열려 있다."}
첫 막대로 함수를, 둘째 막대로 그 함수의 주항을 고르면 대응하는 직사각형을 칠합니다. 테두리가 표 밖으로 열려 있는 쪽은 맞은편 가장자리로 이어진다는 뜻입니다. $1$번 함수는 아래 예시의 변수가 셋인 지도, $2$번은 네 귀퉁이의 예시, $3$번은 칸이 셋인 줄의 반례입니다. $4$번에서는 칸이 $8$개, $4$개, $2$개인 주항이 함께 나오고, $5$번에서는 칸이 둘인 주항이 여섯 개 나옵니다.
:::

## 증명

:::idea
두 변수의 경우에 항 아홉 개와 묶음 아홉 개를 모두 적어 맞추어 봅니다. 변수가 셋이나 넷이면 항을 행의 부분과 열의 부분으로 자르면 됩니다.
:::

:::hint
$s = uv$처럼 항을 앞부분 $u$와 뒷부분 $v$로 자르면, 점 $a = bc$가 $Q(s)$에 드는 것은 $b$와 $c$에 관한 어떤 조건입니까?
:::

:::proof
**(1)** 이웃인 네 쌍 $00$과 $01$, $01$과 $11$, $11$과 $10$, $10$과 $00$은 모두 꼭 한 자리만 다르다. 남은 두 쌍 $00$과 $11$, $01$과 $10$은 두 자리가 다르다.

**(2)** 두 변수 항은 [[boolean-term-and-implicant|곱항과 함축항]]의 (4)에 의해 $3^2 = 9$개이고, 같은 항목의 (2)에 의해 서로 다른 항의 부분정육면체는 서로 다르다. 모두 적으면 다음과 같다.

| $u$ | $Q(u)$ | 묶음 |
|---|---|---|
| $00$ | $00$ | $\gamma_1$ |
| $01$ | $01$ | $\gamma_2$ |
| $11$ | $11$ | $\gamma_3$ |
| $10$ | $10$ | $\gamma_4$ |
| $0{*}$ | $00, 01$ | $\gamma_1, \gamma_2$ |
| ${*}1$ | $01, 11$ | $\gamma_2, \gamma_3$ |
| $1{*}$ | $11, 10$ | $\gamma_3, \gamma_4$ |
| ${*}0$ | $10, 00$ | $\gamma_4, \gamma_1$ |
| ${*}{*}$ | 네 점 모두 | 네 줄 전체 |

셋째 열에는 한 줄인 묶음 넷, 이웃한 두 줄인 묶음 넷, 네 줄 전체가 한 번씩 나온다. 이것이 묶음 전부이다.

**(3)** 행을 정하는 자리의 수를 $m$이라 하자. $n = 3$이면 $m = 1$, $n = 4$이면 $m = 2$이고, 열을 정하는 자리는 둘이다. $n$변수 항 $s$를 앞의 $m$자리 $u$와 뒤의 두 자리 $v$로 자르고, 점 $a$도 같은 방법으로 $b$와 $c$로 자른다. $s_i \ne {*}$인 모든 $i$에서 $a_i = s_i$라는 조건은 앞 $m$자리의 조건과 뒤 두 자리의 조건으로 나뉘므로, $a \in Q(s)$인 것은 정확히 $b \in Q(u)$이고 $c \in Q(v)$일 때이다. 곧 $Q(s)$는 $Q(u)$의 행과 $Q(v)$의 열이 만나는 칸 전체이다.

$v$가 두 변수 항 전체를 움직이면 $Q(v)$는 (2)에 의해 열의 묶음을 한 번씩 모두 지난다. $m = 2$이면 행에 대해서도 같다. $m = 1$이면 $Q(0)$은 첫째 행, $Q(1)$은 둘째 행, $Q({*})$는 두 행 전체이므로 $Q(u)$는 행의 묶음 셋을 한 번씩 지난다. 따라서 $Q(s)$는 모두 직사각형이고, 모든 직사각형은 어떤 항의 $Q(s)$이다. 서로 다른 항의 $Q(s)$는 서로 다르므로 직사각형의 개수는 항의 개수 $3^n$이고, 이것은 $n = 3$이면 $27$, $n = 4$이면 $81$이다. $Q(s)$의 칸이 $2^k$개이면 곱항과 함축항의 (1)에 의해 $2^{\operatorname{st}(s)} = 2^k$이다. $\operatorname{st}(s)$가 $0, 1, 2, 3, 4$일 때 이 수는 $1, 2, 4, 8, 16$으로 서로 다르므로 $\operatorname{st}(s) = k$이고, 글자 수는 $n - k$이다.

**(4)** 항 $s$가 함축항인 것은 $Q(s)$의 모든 점에서 $f$의 값이 $1$인 것이므로 첫 주장은 (3)에서 나온다. $s$가 주항인 것은 $Q(s) \subseteq Q(t)$인 함축항 $t$가 $s$뿐인 것이고, $t \ne s$이면 $Q(t) \ne Q(s)$이므로 이것은 $1$만 적힌 직사각형 가운데 $Q(s)$를 포함하는 더 큰 것이 없다는 것과 같다. $E$가 $f$를 나타내는 것은 $f^{-1}(\{1\})$이 $s \in E$의 $Q(s)$를 모두 합한 집합이라는 것이므로 마지막 주장도 (3)에서 나온다.
:::

## 예시와 반례

:::example[변수가 셋인 지도]
$f^{-1}(\{1\}) = \{000, 010, 100, 101, 110\}$인 함수의 지도를 그립니다. 가로줄은 $x_1$, 세로줄은 $x_2 x_3$의 값입니다.

| $x_1$ \ $x_2 x_3$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 1 | 0 | 0 | 1 |
| **1** | 1 | 1 | 0 | 1 |

첫째 열과 넷째 열은 이웃이므로 두 열의 칸 넷은 직사각형입니다. 열 $00$과 $10$에 공통인 것은 $x_3 = 0$이고 행은 둘 다이므로 항은 ${*}{*}0$입니다. 남은 $1$은 $101$의 칸 하나입니다. 왼쪽 칸 $100$과 묶으면 항 $10{*}$이고, 오른쪽 칸과 위쪽 칸은 $0$이므로 더 키울 수 없습니다.

더 큰 직사각형이 없으므로 둘은 주항입니다. $000$의 칸을 포함하면서 $1$만 든 직사각형은 모두 첫 직사각형 안에 있고, $101$의 칸을 포함하면서 $1$만 든 직사각형은 모두 둘째 직사각형 안에 있습니다. 그래서 둘은 모두 [[essential-prime-implicant|꼭 필요한 주항]]이고 $1$을 모두 덮으므로, 최소식은 $\{{*}{*}0, 10{*}\}$ 하나뿐이고 비용은 $(2, 3)$입니다. 식으로는 $f = x_3' \vee (x_1 \wedge x_2')$입니다.
:::

:::example[네 귀퉁이가 한 직사각형인 지도]
변수가 넷이고 지도가 다음과 같은 함수를 봅니다. 가로줄은 $x_1 x_2$, 세로줄은 $x_3 x_4$의 값입니다.

| $x_1 x_2$ \ $x_3 x_4$ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 1 | 0 | 0 | 1 |
| **01** | 0 | 1 | 1 | 0 |
| **11** | 0 | 1 | 1 | 0 |
| **10** | 1 | 0 | 0 | 1 |

가운데의 네 칸은 행 $01, 11$과 열 $01, 11$이 만나는 곳이므로 항 ${*}1{*}1$입니다. 네 귀퉁이도 직사각형입니다. 행 $10$과 $00$이 이웃이고 열 $10$과 $00$이 이웃이므로, 항은 ${*}0{*}0$입니다.

$1$만 든 다른 직사각형은 모두 이 둘 가운데 하나에 들어 있습니다. 칸이 둘 이상인 직사각형에서는 어느 칸이든 이웃한 칸을 따라 나머지 칸으로 갈 수 있는데, 가운데의 $1$과 귀퉁이의 $1$ 사이에는 이웃한 칸이 없기 때문입니다. 그러니 주항은 둘이고, 둘 다 꼭 필요합니다. 최소식은 $\{{*}0{*}0, {*}1{*}1\}$ 하나이고 비용은 $(2, 4)$입니다. 이 함수는 $x_2$와 $x_4$의 값이 같은지를 묻는 함수입니다.
:::

:::counterexample[수의 크기대로 줄을 세운 표]
줄을 $00$, $01$, $10$, $11$의 차례로 세우면 (2)가 깨집니다. 가운데의 이웃한 두 줄 $01$과 $10$은 공통인 자리가 없어서, 둘을 모두 덮는 항은 ${*}{*}$뿐입니다. 거꾸로 항 ${*}1$의 점 $01$과 $11$은 둘째 줄과 넷째 줄로 떨어져 있습니다. 표를 그릴 때 가장 흔한 실수입니다.
:::

:::counterexample[칸이 셋인 줄]
$n = 3$인 지도의 첫 행이 차례로 $1, 1, 1, 0$이고 둘째 행이 모두 $0$이라 합시다. $1$인 세 칸은 나란히 이어져 있지만, 셋은 묶음의 길이가 아니므로 직사각형이 아닙니다. 세 점 $000$, $001$, $011$을 정확히 덮는 항은 없습니다. 이때는 겹치는 두 직사각형 $00{*}$과 $0{*}1$로 덮습니다. 가운데 칸 $001$은 두 번 덮이지만, $1 \vee 1 = 1$이므로 식의 값은 그대로입니다.
:::

## 확인 질문

:::check[$n = 4$인 지도에서 오른쪽 위 귀퉁이와 왼쪽 아래 귀퉁이의 두 칸만으로 된 집합은 직사각형인가?]
아닙니다. 두 칸의 점은 $0010$과 $1000$이고 두 자리가 다릅니다. 둘을 모두 덮는 가장 작은 부분정육면체는 ${*}0{*}0$, 곧 네 귀퉁이 전체입니다. 가장자리가 이어져 있다고 해서 마주 보는 귀퉁이가 바로 이웃인 것은 아닙니다.
:::

:::check[지도에서 한 칸과 꼭 한 자리만 다른 칸은 몇 개인가? 그 칸들은 모두 이웃한 줄에 있는가?]
자리가 $n$개이므로 $n$개입니다. $n = 4$이면 같은 행의 이웃한 두 칸과 같은 열의 이웃한 두 칸입니다. 행의 값은 그대로이고 열의 값이 한 자리만 다른 칸은 (1)에 의해 이웃한 열에 있고, 행과 열을 바꾸어도 같습니다. $n = 3$이면 같은 행의 이웃한 두 칸과 같은 열의 다른 한 칸입니다.
:::
