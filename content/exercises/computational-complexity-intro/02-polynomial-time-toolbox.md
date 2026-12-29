---
written_by: Claude
status: reviewed
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "tex:17951 (연습문제) — 문제 '이어 붙이기와 별'의 물음과 같은 종류(출처는 결정가능한 언어가 이어 붙이기와 별에 대하여 닫혀 있음을 묻는다. 이 문제는 P 에 속하는 언어에서 묻고, 앞부분마다 답을 적은 표를 쌓아 나누는 방법을 모두 해 보지 않는다)"
added: 2026-12-29
---

:::exercise[홀수 번째 글자만 남기기]
$A$는 입력 알파벳이다. $x = a_1 a_2 \cdots a_n \in A^*$에서 홀수 번째 글자만 차례로 남긴 단어 $a_1 a_3 a_5 \cdots$를 $\operatorname{odd}(x)$, 짝수 번째 글자만 남긴 단어 $a_2 a_4 \cdots$를 $\operatorname{even}(x)$로 쓰자.

1. $\operatorname{odd}$를 단어에 대한 재귀로 적고, $x = 01101$에서 값이 쌓이는 모습을 적어라.
2. $\operatorname{odd}, \operatorname{even} \in \mathsf{FP}$임을 도구 상자의 번호로 보여라.
3. $S = \{x \in A^* : \operatorname{odd}(x) = \operatorname{even}(x)\}$는 어떤 단어들의 언어인가? $S \in \mathsf{P}$임을 보여라.
:::

:::solution
**1.** $x$의 뒤에 글자 $a$를 붙이면 $a$는 $|x| + 1$번째 글자이다. 따라서
$$
\begin{aligned}
\operatorname{odd}(\varepsilon) &= \varepsilon, \\
\operatorname{odd}(xa) &=
\begin{cases}
\operatorname{odd}(x) a & (|x|\text{가 짝수}) \\
\operatorname{odd}(x) & (|x|\text{가 홀수})
\end{cases}
\end{aligned}
$$
이다. $01101$의 앞부분 $\varepsilon, 0, 01, 011, 0110, 01101$에서 값은 차례로 $\varepsilon, 0, 0, 01, 01, 011$이다.

**2.** [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (v)에 $y = 11$을 넣은 함수는 $|x|$를 $2$로 나눈 나머지를 $1$의 줄로 적은 것이다. "$|x|$가 짝수이다"는 이 값이 $\varepsilon$과 같다는 것이므로, 자리에 정해 둔 단어를 넣는 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (2)와 같은 항목의 (4)에 의해 $\mathsf{P}$에 속한다. 단어 $za$와 $z$를 값으로 하는 함수는 [[polynomial-time-function|다항 시간 함수]]의 (6)의 (ii), (iii)과 합성으로 $\mathsf{FP}$에 있다. 그러므로 경우 나누기, 곧 다항 시간 함수의 합성과 경우 나누기의 (3)에 의해
$$
h_a(x, z) =
\begin{cases}
za & (|x|\text{가 짝수}) \\
z & (|x|\text{가 홀수})
\end{cases}
$$
는 $\mathsf{FP}$의 원소이다. $|h_a(x, z)| \le |z| + 1$이므로 [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 (4)의 (i)과 (1)에 의해 $\operatorname{odd} \in \mathsf{FP}$이다.

$x$에서 첫 글자를 지운 단어를 $x'$이라 하면($\varepsilon' = \varepsilon$) $x$의 짝수 번째 글자는 $x'$의 홀수 번째 글자이므로 $\operatorname{even}(x) = \operatorname{odd}(x')$이다. 단어를 다루는 다항 시간 함수의 (1)의 (ii)와 합성에 의해 $\operatorname{even} \in \mathsf{FP}$이다.

**3.** $|x| = n$이면 $\operatorname{odd}(x)$의 길이는 $n$이 짝수일 때 $n/2$, 홀수일 때 $(n + 1)/2$이고 $\operatorname{even}(x)$의 길이는 각각 $n/2$, $(n - 1)/2$이다. 그래서 $x \in S$이면 $n$은 짝수이고, $1 \le i \le n/2$에서 $a_{2i-1} = a_{2i}$이다. 거꾸로 이런 단어는 $S$에 속한다. 곧 $S$는 $b_1 b_1 b_2 b_2 \cdots b_k b_k$($k \ge 0$, $b_i \in A$) 꼴의 단어 전체이다. 다항 시간 함수의 합성과 경우 나누기의 (4)의 마지막 문장, 곧 $\mathsf{FP}$의 두 함수의 값이 같은 $x$ 전체가 $\mathsf{P}$에 속한다는 것에 의해 $S \in \mathsf{P}$이다.
:::

:::exercise[항의 길이 순으로 늘어놓기]
$A$는 입력 알파벳, $c \notin A$이고 $A_c = A \cup \{c\}$는 입력 알파벳이다. 목록 $y = [x_1, \dots, x_m]_c$의 항을 길이가 짧은 것부터 늘어놓되, 길이가 같은 항은 원래의 순서를 지킨 목록을 $\operatorname{sort}(y)$로 쓰자. 목록이 아닌 $y \in A_c^*$에서는 $\operatorname{sort}(\operatorname{list}_c(y))$를 값으로 한다.

1. $c = \#$이고 $y = [011, \varepsilon, 10, 1, 00]_{\#}$일 때 $y$와 $\operatorname{sort}(y)$를 단어로 적어라.
2. $\operatorname{sort} \in \mathsf{FP}$임을 보여라.
3. $y$의 항이 둘 이상이면 두 번째로 짧은 항($\operatorname{sort}(y)$의 둘째 항)이고 아니면 $\varepsilon$인 함수가 $\mathsf{FP}$에 있음을 보여라.
:::

:::solution
**1.** $y = 011\#\#10\#1\#00\#$이다. 길이가 $0$인 항은 $\varepsilon$, $1$인 항은 $1$, $2$인 항은 차례로 $10$, $00$, $3$인 항은 $011$이므로
$$
\begin{aligned}
\operatorname{sort}(y) &= [\varepsilon, 1, 10, 00, 011]_{\#} \\
&= \#1\#10\#00\#011\#
\end{aligned}
$$
이다.

**2.** 길이마다 그 길이의 항만 남긴 목록을 만들어 차례로 잇는다. $u \in \{1\}^*$에 대하여, $y$의 항 가운데 길이가 $|u|$인 것만 원래 순서로 남긴 목록을 $g(u, y)$라 하자. 관계 $|x| = |u|$는 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (4)의 (i)에 의해 $\mathsf{P}$에 속하므로, [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (6)에 의해 $g \in \mathsf{FP}$이다.

$M$을 항의 길이 가운데 가장 큰 것이라 하자. 목록을 훑는 다항 시간 함수의 (5)의 (iii)에 의해 $1^M$은 $y$의 $\mathsf{FP}$ 함수이고, $1$을 하나 붙인 $w = 1^{M+1}$도 그렇다. 같은 항목의 (2)의 (i)과 합성에 의해
$$
g(1^0, y)\, g(1^1, y) \cdots g(1^M, y)
$$
를 값으로 하는 함수는 $\mathsf{FP}$에 있다. 목록을 이어 붙인 단어는 항을 차례로 이은 목록이다(같은 항목의 (1)의 (iv)). $y$의 항은 길이가 $0$ 이상 $M$ 이하이므로 꼭 한 번씩 나오고, 길이가 짧은 것이 앞에 오며, 길이가 같은 것끼리는 $g$가 원래 순서를 지킨다. 따라서 이 값은 $\operatorname{sort}(y)$이다. 항이 없으면 $M = 0$이고 값은 $g(\varepsilon, y) = \varepsilon$이다.

**3.** 목록을 훑는 다항 시간 함수의 (1)의 (iii)의 $\operatorname{item}_c(\operatorname{sort}(y), 11)$이 그런 함수이다. 항이 둘 이상이면 둘째 항이고 아니면 $\varepsilon$이다. $\operatorname{sort}$와의 합성이므로 $\mathsf{FP}$에 있다. 1의 $y$에서 값은 $1$이다.
:::

:::exercise[이어 붙이기와 별]
$A$는 입력 알파벳이고 $K, L \subseteq A^*$는 $\mathsf{P}$에 속하는 언어이다.

1. $KL \in \mathsf{P}$임을 보여라.
2. $x = a_1 \cdots a_n \in A^*$에 대하여, $0 \le j \le n$일 때 $j + 1$번째 글자가 $a_1 \cdots a_j \in L^{\star}$이면 $1$, 아니면 $0$인 길이 $n + 1$의 단어를 $f(x)$라 하자. $L = \{01, 10, 011\}$이고 $x = 011001$일 때 $f(x)$를 구하여라.
3. $L^{\star} \in \mathsf{P}$임을 보여라.
:::

:::solution
**1.** $x \in KL$인 것은 정확히, $x$의 처음 $i$글자가 $K$에, 나머지가 $L$에 속하는 $0 \le i \le |x|$가 있을 때이다. [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (3)의 (i)의 $\operatorname{take}$와 $\operatorname{drop}$, 그리고 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (4)에 의해 관계
$$
\begin{aligned}
&\operatorname{take}(x, 1^i) \in K \text{이고} \\
&\operatorname{drop}(x, 1^i) \in L
\end{aligned}
$$
은 $(1^i, x)$에 대한 다항 시간 관계이다. 이런 $i < |x| + 1$이 있는지를 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (4)의 (i)로 묻는다. 범위를 주는 단어 $1^{|x| + 1}$은 $x$의 $\mathsf{FP}$ 함수이다(단어를 다루는 다항 시간 함수의 (2)의 (i)). 따라서 $KL \in \mathsf{P}$이다.

**2.** 앞부분마다 마지막 조각을 떼어 본다.

| 앞부분 | $L^{\star}$에 속하는가 | 나누는 법 |
|---|---|---|
| $\varepsilon$ | 예 | 조각 $0$개 |
| $0$ | 아니요 | |
| $01$ | 예 | $01$ |
| $011$ | 예 | $011$ |
| $0110$ | 예 | $01 \cdot 10$ |
| $01100$ | 아니요 | |
| $011001$ | 예 | $01 \cdot 10 \cdot 01$ |

$01100$이 속하지 않는 것은, 마지막 조각이 $00$으로 끝나야 하는데(길이가 $2$ 이상이므로) $L$에 그런 단어가 없기 때문이다. $0$이 속하지 않는 것은 $L$의 단어의 길이가 $2$ 이상이기 때문이다. $f(x) = 1011101$이다.

**3.** 먼저 다음을 보인다. $w \in A^*$이고 $m = |w| \ge 1$일 때,

> $w \in L^{\star}$인 것은 정확히, $w$의 처음 $j$글자가 $L^{\star}$에 속하고 나머지가 $L$에 속하는 $0 \le j < m$이 있을 때이다.

그런 $j$가 있으면 [[formal-language|언어와 언어의 연산]]의 (4)에 의해 $L \subseteq L^{\star}$이고 $L^{\star}$의 두 단어를 이은 것도 $L^{\star}$에 속하므로 $w \in L^{\star}$이다. 거꾸로 $w \in L^{\star}$이면 같은 항목의 (1)에 의해 $w = w_1 \cdots w_k$이고 $w_i \in L$이다. $w \ne \varepsilon$이므로 $w_i \ne \varepsilon$인 가장 큰 $i$가 있다. $w = (w_1 \cdots w_{i-1}) w_i$이고 $w_1 \cdots w_{i-1} \in L^{\star}$, $w_i \in L$이며, $w_i \ne \varepsilon$이므로 앞 조각의 길이는 $m$보다 작다.

그래서 $f$는 다음 재귀를 만족한다. $f(\varepsilon) = 1$이고 $f(xa) = f(x)\, b$이다. 글자 $b$는, $j \le |x|$이고
$$
\begin{aligned}
&\operatorname{at}(f(x), 1^{j+1}) = 1 \text{이며} \\
&\operatorname{drop}(xa, 1^j) \in L
\end{aligned}
$$
인 수 $j$가 있으면 $1$, 없으면 $0$이다. $\operatorname{at}$은 단어를 다루는 다항 시간 함수의 (3)의 (ii)의 것이다.

$h_a(x, z)$를 위에서 $f(x)$를 $z$로 바꾸어 정한 $zb$라 하자. 괄호 안의 조건은 $(1^j, x, z)$에 대한 다항 시간 관계이므로(다항 시간 함수의 합성과 경우 나누기의 (4)), $j < |x| + 1$의 범위에서 있는지는 목록을 훑는 다항 시간 함수의 (4)의 (i)에 의해 $\mathsf{P}$에 속하고, 경우 나누기로 $h_a \in \mathsf{FP}$이다. $|h_a(x, z)| = |z| + 1$이므로 [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 (4)의 (i)과 (1)에 의해 $f \in \mathsf{FP}$이다.

$x \in L^{\star}$인 것은 정확히 $f(x)$의 마지막 글자가 $1$일 때이다. 마지막 글자는 $\mathsf{FP}$ 함수로 뽑으므로(단어를 다루는 다항 시간 함수의 (1)의 (i)) $L^{\star} \in \mathsf{P}$이다. $x$를 조각으로 나누는 방법은 $x$가 길면 매우 많을 수 있다. 이 풀이는 나누는 방법을 모두 해 보지 않고, 앞부분마다 답을 한 번씩만 적어 두고 다시 쓴다.
:::

:::exercise[번호를 어떻게 적느냐에 달린 피보나치 수]
$F_n$은 $n$번째 [[fibonacci-numbers|피보나치 수]]이다. $F_0 = 0$, $F_1 = 1$, $F_{n+2} = F_{n+1} + F_n$이다.

1. $1^m$에서 값이 $\operatorname{bin}(F_m)$인 함수 $\{1\}^* \to \{0, 1\}^*$는 $\mathsf{FP}$의 원소임을 보여라.
2. $y \in \{0, 1\}^*$에서 값이 $\operatorname{bin}(F_{\operatorname{val}(y)})$인 함수 $G$는 $\mathsf{FP}$의 원소가 아님을 보여라.
3. $y, z \in \{0, 1\}^*$에서, $N = \operatorname{val}(z) \ge 1$이면 $F_{\operatorname{val}(y)}$를 $N$으로 나눈 나머지의 이진 표기이고 $N = 0$이면 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소임을 보여라. 이 방법으로 $y = 1101$, $N = 10$일 때의 값을 구하여라.
:::

:::solution
**1.** 두 값 $f_1(1^m) = \operatorname{bin}(F_m)$과 $f_2(1^m) = \operatorname{bin}(F_{m+1})$을 함께 고친다.
$$
\begin{aligned}
f_1(1^{m+1}) &= f_2(1^m), \\
f_2(1^{m+1}) &= \operatorname{bin}\bigl(\operatorname{val}(f_1(1^m)) \\
&\qquad\ + \operatorname{val}(f_2(1^m))\bigr)
\end{aligned}
$$
이고 $f_1(\varepsilon) = \varepsilon$, $f_2(\varepsilon) = 1$이다. 덧셈은 [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (2)에 의해 $\mathsf{FP}$에 있다.

길이를 본다. $F_0 = 0 < 2^0$, $F_1 = 1 < 2^1$이고, $F_n < 2^n$, $F_{n+1} < 2^{n+1}$이면 $F_{n+2} < 2^n + 2^{n+1} < 2^{n+2}$이다. 따라서 모든 $m$에서 $F_m < 2^m$이고, 이진 단어의 산술의 (1)의 (iii)에 의해 $|\operatorname{bin}(F_m)| \le m$이다. $f_1$, $f_2$의 값의 길이가 $m + 1$ 이하이므로 [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 (2)에 의해 둘 다 $\mathsf{FP}$의 원소이다.

**2.** $F_{n+2} = F_{n+1} + F_n \ge 2F_n$이다. $F_n \le F_{n+1}$이기 때문이다(피보나치 수의 (2)). $F_1 = 1$이므로 $k$에 대한 귀납법으로 $F_{2k+1} \ge 2^k$이다. $r \ge 0$일 때 $\operatorname{val}(1^{r+1}) = 2^{r+1} - 1 = 2(2^r - 1) + 1$이므로
$$
F_{\operatorname{val}(1^{r+1})} \ge 2^{2^r - 1}
$$
이다. $|\operatorname{bin}(n)| \le s$이면 $n < 2^s$이므로(이진 단어의 산술의 (1)의 (iii)) $|G(1^{r+1})| \ge 2^r$이다.

$G \in \mathsf{FP}$라 하자. $1^r$에서 값이 $1 0^r$인 함수와 $G(1^{r+1})$인 함수는 준동형과 이어 붙이기와 합성으로 $\mathsf{FP}$에 있다([[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (1)의 (iii)). 이진 단어의 산술의 (3)에 $x = 10^r$, $w = G(1^{r+1})$을 넣으면 $\operatorname{val}(10^r) = 2^r \le |w|$이므로 값은 $1^{2^r}$이다. 그러면 $1^r$에서 값이 $1^{2^r}$인 함수가 $\mathsf{FP}$에 있다. 이 함수는 길이가 유계인 재귀의 (5)의 $f$이므로 모순이다. $f(1^0) = 1$이고 한 글자마다 길이가 두 배가 되어 $f(1^r) = 1^{2^r}$이기 때문이다.

**3.** 피보나치 수의 덧셈 공식 (4), 곧 $F_{m+n+1} = F_{m+1}F_{n+1} + F_m F_n$에 $m = n = k$와 $m = k + 1$, $n = k$를 넣으면
$$
\begin{aligned}
F_{2k+1} &= F_{k+1}^2 + F_k^2, \\
F_{2k+2} &= F_{k+2}F_{k+1} + F_{k+1}F_k \\
&= F_{k+1}^2 + 2F_k F_{k+1}
\end{aligned}
$$
이다. 둘째 식에서는 $F_{k+2} = F_{k+1} + F_k$를 썼다. 두 식을 빼면 $F_{2k} = 2F_k F_{k+1} - F_k^2$이다.

$N \ge 1$이고 $k = \operatorname{val}(y)$일 때 $F_k$, $F_{k+1}$을 $N$으로 나눈 나머지를 $\alpha$, $\beta$라 하자. 합과 곱의 나머지는 나머지만으로 정해지고 $\alpha \le N$이므로, $F_{2k}$, $F_{2k+1}$, $F_{2k+2}$의 나머지는 차례로 다음 수의 나머지이다.
$$
\begin{gathered}
\alpha(2\beta + (N - \alpha)), \\
\alpha^2 + \beta^2, \\
\beta^2 + 2\alpha\beta
\end{gathered}
$$
첫째 수는 $2\alpha\beta - \alpha^2 + \alpha N$이다. $\operatorname{val}(yc) = 2k + c$이므로, $y$의 뒤에 $0$을 붙이면 새 쌍은 앞의 둘이고 $1$을 붙이면 뒤의 둘이다. 처음 쌍은 $0$과, $1$을 $N$으로 나눈 나머지이다.

두 나머지의 이진 표기를 $y$에 대한 동시 재귀로 정한다. $N = 0$일 때는 두 값을 늘 $\varepsilon$으로 둔다. 바꾸는 함수는 이진 단어의 산술의 (2)의 셈과 경우 나누기([[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (3))로 만들어지므로 $\mathsf{FP}$에 있다. 값은 $N$보다 작고 $N < 2^{|z|}$이므로 길이가 $|z|$ 이하이다. 길이가 유계인 재귀의 (2)에 의해 두 함수는 $\mathsf{FP}$에 있고, 첫째가 구하는 함수이다.

$y = 1101$, $N = 10$이면 다음과 같다.

| 읽은 부분 | $k$ | $\alpha$, $\beta$ |
|---|---|---|
| $\varepsilon$ | $0$ | $0$, $1$ |
| $1$ | $1$ | $1$, $1$ |
| $11$ | $3$ | $2$, $3$ |
| $110$ | $6$ | $8$, $3$ |
| $1101$ | $13$ | $3$, $7$ |

셋째 줄에서 넷째 줄로 갈 때 $2(6 + 8) = 28$과 $4 + 9 = 13$의 나머지를 구했다. 답은 $3$이고, $F_{13} = 233$의 끝자리와 맞다. 번호를 이진 표기로 주면 값을 다 적는 것은 할 수 없지만 나머지는 구할 수 있다.
:::

:::exercise[언제 멈추는지 적기]
[[code-of-a-turing-machine|튜링 기계의 부호]]의 표준 기계 $M$이 $u = 3$, $v = 5$이고, 상태 $1$에서 다음과 같이 움직인다. 쓰는 글자는 모두 읽은 글자와 같다.

| 읽은 글자 | 다음 상태 | 움직임 |
|---|---|---|
| ${\blacktriangleright}$, $0$ | $1$ | $1$ |
| $1$ | $2$ | $0$ |
| $\square$, $\#$ | $3$ | $0$ |

1. $\operatorname{tab}(M)$의 항을 모두 적고 $|\operatorname{desc}(M)|$을 구하여라.
2. $w = \operatorname{desc}(M)$일 때, $x = 0010$과 $x = 000$에서 $\operatorname{clock}(w, x, 1^i)$의 값을 모든 $i \ge 0$에 대하여 구하여라.
3. $w, x \in \{0, 1\}^*$, $z \in \{1\}^*$에 대하여, $M_w$가 $x$에서 $|z|$걸음 안에 멈추면 멈춘 시각 $t$를 $1^t$으로 적은 것이고 아니면 $1^{|z|+1}$인 함수 $\theta$가 $\mathsf{FP}$에 있음을 보여라.
4. "$M_w$가 $x$에서 $|z|$걸음 안에 멈추고, 그때까지 $M_{w'}$은 $x$에서 멈추지 않았거나 같은 시각에 멈춘다"인 $(w, w', x, z)$ 전체가 $\mathsf{P}$에 속함을 보여라.
:::

:::solution
**1.** 글자 $a$의 번호는 $a + 3$이므로 ${\blacktriangleright}$, $\square$, $0$, $1$, $\#$의 번호는 $1$, $2$, $3$, $4$, $5$이다. 멈춤 상태가 아닌 상태는 $1$뿐이다. 항과 그 길이는 다음과 같다.

| 항 | 길이 |
|---|---|
| $[1^3, 1^5]_{\mathtt{,}}$ | $10$ |
| $[1^1, 1^1, 1^1, 1^1, 1^3]_{\mathtt{,}}$ | $12$ |
| $[1^1, 1^2, 1^3, 1^2, 1^2]_{\mathtt{,}}$ | $15$ |
| $[1^1, 1^3, 1^1, 1^3, 1^3]_{\mathtt{,}}$ | $16$ |
| $[1^1, 1^4, 1^2, 1^4, 1^2]_{\mathtt{,}}$ | $18$ |
| $[1^1, 1^5, 1^3, 1^5, 1^2]_{\mathtt{,}}$ | $21$ |

항이 $6$개이고 항마다 $\#$이 하나씩 붙으므로 $|\operatorname{tab}(M)| = 92 + 6 = 98$이다. 끝에 $\mathtt{;}$를 붙이고 글자마다 두 글자로 바꾸므로 $|\operatorname{desc}(M)| = 2 \cdot 99 = 198$이다.

**2.** 시각 $i \ge 1$에 멈추지 않았으면 머리는 칸 $i$에 있다. $0010$에서는 칸 $3$에서 $1$을 읽으므로 시각 $4$에 상태 $2$로 멈춘다. $000$에서는 칸 $4$에서 $\square$를 읽으므로 시각 $5$에 상태 $3$으로 멈춘다. 따라서

| $x$ | $\varepsilon$인 $i$ | $i$가 더 클 때의 값 |
|---|---|---|
| $0010$ | $0 \le i \le 3$ | $i \ge 4$에서 $1$ |
| $000$ | $0 \le i \le 4$ | $i \ge 5$에서 $0$ |

이다.

**3.** $x \in \{0, 1\}^*$은 모든 $M_w$가 읽을 수 있다. 그러므로 $M_w$가 $x$에서 $i$걸음 안에 멈추는 것은 정확히 $\operatorname{clock}(w, x, 1^i) \ne \varepsilon$일 때이다. $\operatorname{clock} \in \mathsf{FP}$이므로([[clocked-universal-function|시계가 달린 보편 함수]]의 (4)) 이 관계는 $(1^i, w, x)$에 대한 다항 시간 관계이다. 멈춘 시각은 이 관계가 성립하는 가장 작은 $i$이다. [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (5)의 (i)을 범위 $1^{|z| + 1}$에 쓰면, $i \le |z|$인 그런 $i$가 있을 때 가장 작은 것의 $1^i$이고 없을 때 $1^{|z|+1}$이다. 이것이 $\theta(w, x, z)$이다.

**4.** 조건은 $|\theta(w, x, z)| \le |z|$이고 $|\theta(w, x, z)| \le |\theta(w', x, z)|$인 것과 같다. $M_{w'}$이 $|z|$걸음 안에 멈추지 않으면 $|\theta(w', x, z)| = |z| + 1$이어서 둘째 부등식이 저절로 성립하고, 멈추면 두 값은 실제로 멈춘 시각이다. 길이를 견주는 관계는 $\mathsf{P}$에 속하므로([[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (4)의 (i)) [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (4)에 의해 이 관계도 $\mathsf{P}$에 속한다.
:::

:::exercise[무한히 많은 언어의 합집합]
$\mathsf{P}$에 속하는 언어 유한 개의 합집합은 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (4)에 의해 $\mathsf{P}$에 속한다.

1. $\{1\}$ 위의 언어로서 원소가 $1$개인 것들의 합집합 가운데 $\mathsf{P}$에 속하지 않는 것이 있음을 보여라.
2. $\mathsf{P}$에 속하는 $\{1\}$ 위의 언어들의 교집합 가운데 $\mathsf{P}$에 속하지 않는 것이 있음을 보여라.
3. $A$가 입력 알파벳, $R \subseteq A^* \times \{1\}^*$이 $\mathsf{P}$에 속하고 $C$, $d$가 수라 하자. $L_i = \{x \in A^* : R(x, 1^i)\}$로 두면, $i < C|x|^d + C$이고 $x \in L_i$인 $i$가 있는 $x \in A^*$ 전체의 언어는 $\mathsf{P}$에 속함을 보여라. 1의 합집합은 왜 이렇게 되지 않는가?
:::

:::solution
**1.** [[turing-machines-and-partial-recursive-functions|튜링 기계와 부분 재귀 함수]]의 (4)에 의해, $I_M(1^x)$에서 멈추는 수 $x$ 전체의 집합 $B$가 결정가능 집합이 아닌 튜링 기계 $M$이 있다. $U = \{1^x : x \in B\}$는 $x \in B$에 대한 $\{1^x\}$들의 합집합이다. $U \in \mathsf{P}$라면 [[polynomial-time-function|다항 시간 함수]]의 (5)의 (i)에 의해 $U$를 어떤 $T$ 시간 안에 결정하는 기계가 있고, 튜링 기계와 부분 재귀 함수의 (5)에 의해 $B$는 결정가능 집합이다. 이는 모순이므로 $U \notin \mathsf{P}$이다. 원소가 $1$개인 언어는 유한집합이므로 모두 $\mathsf{P}$에 속한다(다항 시간 함수의 합성과 경우 나누기의 (5)).

**2.** $x \notin B$인 수 $x$마다 $E_x = \{1\}^* - \{1^x\}$로 두면 다항 시간 함수의 합성과 경우 나누기의 (4)에 의해 $E_x \in \mathsf{P}$이다. $B$가 결정가능 집합이 아니므로 $x \notin B$인 $x$가 있다. 없다면 $U = \{1\}^* \in \mathsf{P}$이기 때문이다. $E_x$들의 교집합은 $x \notin B$인 $1^x$을 모두 뺀 것, 곧 $U$이고 $U \notin \mathsf{P}$이다.

**3.** $x$에서 $1^{C|x|^d + C}$을 값으로 하는 함수는 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (iv)에 의해 $\mathsf{FP}$에 있다. 이 단어를 범위로 하여 $R(x, 1^i)$인 $i$가 있는지를 묻는 관계는 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (4)의 (i)과 합성에 의해 $\mathsf{P}$에 속한다.

1에서도 $1^x$은 $L_i = \{1^i\}$ 가운데 $i = x$인 것에만 속할 수 있으므로 범위는 짧다. 모자라는 것은 $R$이다. $U$를 이 꼴로 적으려면 "$i \in B$이고 $1^x = 1^i$이다"를 $R(1^x, 1^i)$로 써야 하는데, 그러면 $R(1^x, 1^x)$인 $x$ 전체가 $B$이므로 $R \in \mathsf{P}$일 수 없다. 언어 하나하나가 $\mathsf{P}$에 속하는 것과, 번호를 함께 받아 한꺼번에 판정하는 관계가 $\mathsf{P}$에 속하는 것은 다르다.
:::
