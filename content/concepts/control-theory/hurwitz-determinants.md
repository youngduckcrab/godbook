---
title: 후르비츠 행렬식 판정
title_en: The Hurwitz Determinant Criterion
aliases: [후르비츠 판정법, 루스–후르비츠 배열행렬, 후르비츠 소행렬식, Hurwitz criterion, Hurwitz determinants, Hurwitz minors]
kind: theorem
field: control-theory
msc: ["93D20", "15A15", "26C10"]
level: undergrad
summary: 다항식의 계수를 규칙대로 늘어놓은 행렬의 왼쪽 위 소행렬식이 모두 양수인 것이, 최고차계수가 양수인 실계수 다항식의 모든 근의 실수부가 음수라는 것과 같다. 차수 2, 3, 4에서는 간단한 부등식이 된다.
requires: [routh-reduction, argument-change-along-imaginary-axis, determinant-over-a-commutative-ring, determinant-product-and-transpose-over-a-commutative-ring]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.1절 Reminders on stability notions, Theorem 16, p.59"
    checked: original
    note: "출처는 행렬과 판정을 증명 없이 적는다. 출처는 최고차계수를 $a_0$으로 쓰고 행렬을 H라 부른다. 이 사이트에서는 H로 다른 행렬을 나타내므로 글자를 바꾸었다."
  - ref: holtz-hermite-biehler-routh-hurwitz
    loc: "2절, Theorem 3–4와 그 증명, p.3"
    checked: original
    note: "출처는 차수를 줄일 때 소행렬식이 한 수만큼 곱해지며 옮겨 간다는 것을 무한행렬의 분해로 보인다. 이 항목의 (1)은 같은 생각을 행 연산으로, 최고차항 쪽에서 줄이는 단계에 대하여 적은 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n \ge 1$이 정수이고 $p = a_nX^n + \cdots + a_0$이 $a_n \ne 0$인 실계수 다항식이라 하자. $k < 0$이거나 $k > n$이면 $a_k = 0$으로 읽는다. 후르비츠 다항식은 [[argument-change-along-imaginary-axis|허수축을 따라 변하는 편각]]의 것이다.

**루스–후르비츠 배열행렬.** $(i, j)$ 성분이 $a_{n-2j+i}$인 $n \times n$ 행렬을 $p$의 **루스–후르비츠 배열행렬**(Hurwitz array matrix)이라 하고 $\mathsf{D}(p)$로 쓴다. 곧
$$
\mathsf{D}(p) =
\begin{pmatrix}
a_{n-1} & a_{n-3} & a_{n-5} & \cdots \\
a_n & a_{n-2} & a_{n-4} & \cdots \\
0 & a_{n-1} & a_{n-3} & \cdots \\
0 & a_n & a_{n-2} & \cdots \\
\vdots & \vdots & \vdots & \ddots
\end{pmatrix}
$$
이다. $1 \le k \le n$일 때 $\mathsf{D}(p)$의 처음 $k$개의 행과 열로 만든 $k \times k$ 행렬의 [[determinant-over-a-commutative-ring|행렬식]]을 $\Delta_k(p)$로 쓴다. 특성다항식의 모든 복소수 근의 실수부가 음수인 행렬을 후르비츠 행렬이라 부르므로, $\mathsf{D}(p)$에는 그 이름을 쓰지 않는다.

다음이 성립한다.

1. (점화식) $\Delta_1(p) = a_{n-1}$이다. $n \ge 2$이고 $a_{n-1} \ne 0$이며 $q$가 $p$에서 [[routh-reduction|루스 단계]]로 얻은 다항식이면, $2 \le k \le n$에서
   $$
   \Delta_k(p) = a_{n-1}\,\Delta_{k-1}(q)
   $$
   이다.
2. (판정) $a_n > 0$이라 하자. $p$가 후르비츠 다항식인 것은 정확히 $\Delta_1(p), \Delta_2(p), \dots, \Delta_n(p)$가 모두 양수일 때이다.
3. (낮은 차수) $a_n > 0$이라 하자. $p$가 후르비츠 다항식인 것은 정확히 다음 조건이 성립할 때이다.
   - (i) $n = 2$일 때: $a_1 > 0$이고 $a_0 > 0$이다.
   - (ii) $n = 3$일 때: $a_2 > 0$, $a_0 > 0$이고 $a_2a_1 > a_3a_0$이다.
   - (iii) $n = 4$일 때: $a_3$, $a_2$, $a_1$, $a_0$이 모두 양수이고 $a_1a_2a_3 > a_1^2a_4 + a_3^2a_0$이다.
:::

:::english
Let $n \ge 1$ and let $p = a_nX^n + \cdots + a_0$ be a real polynomial with $a_n \ne 0$; read $a_k = 0$ for $k < 0$ and for $k > n$.

The **Hurwitz array matrix** $\mathsf{D}(p)$ of $p$ is the $n \times n$ matrix with $(i, j)$ entry $a_{n-2j+i}$. For $1 \le k \le n$ let $\Delta_k(p)$ be the determinant of its upper left $k \times k$ block. (We reserve the name "Hurwitz matrix" for matrices whose complex eigenvalues all have negative real part.)

1. $\Delta_1(p) = a_{n-1}$. If $n \ge 2$, $a_{n-1} \ne 0$ and $q$ is obtained from $p$ by a Routh step, then $\Delta_k(p) = a_{n-1}\,\Delta_{k-1}(q)$ for $2 \le k \le n$.
2. Let $a_n > 0$. Then $p$ is a Hurwitz polynomial if and only if $\Delta_1(p), \dots, \Delta_n(p)$ are all positive.
3. Let $a_n > 0$. Then $p$ is a Hurwitz polynomial if and only if: (i) for $n = 2$, $a_1 > 0$ and $a_0 > 0$; (ii) for $n = 3$, $a_2 > 0$, $a_0 > 0$ and $a_2a_1 > a_3a_0$; (iii) for $n = 4$, $a_3, a_2, a_1, a_0$ are all positive and $a_1a_2a_3 > a_1^2a_4 + a_3^2a_0$.
:::

## 직관

[[routh-hurwitz-criterion|루스 표]]는 나눗셈을 되풀이하므로 계수가 문자이면 분수가 겹겹이 쌓입니다. 후르비츠의 판정은 같은 정보를 나눗셈 없는 다항식 부등식으로 적은 것입니다. 계수에 매개변수가 들어 있어 "언제 안정한가"를 물을 때 편리합니다.

왜 같은 정보인지는 가우스 소거를 떠올리면 보입니다. $\mathsf{D}(p)$의 첫 두 행은 루스 표의 첫 두 줄이고, 그 아래로 같은 두 행이 한 칸씩 밀려 되풀이됩니다. 둘째 행에서 첫째 행의 몇 배를 빼고, 넷째 행에서 셋째 행의 같은 배를 빼면, 루스 단계가 모든 쌍에서 한꺼번에 일어납니다. 그 결과로 첫 열에는 $a_{n-1}$ 하나만 남고, 나머지 부분은 차수가 하나 낮은 다항식의 배열행렬입니다.

## 증명

:::idea
짝수 번째 행에서 바로 위 행의 $c$배를 빼면 첫 행과 첫 열을 떼어 낸 나머지가 $\mathsf{D}(q)$가 된다. 이 행 연산은 왼쪽 위 소행렬식을 하나도 바꾸지 않는다.
:::

:::hint
$q$의 $X^{n-2m}$의 계수는 모든 정수 $m$에서 $a_{n-2m} - ca_{n-1-2m}$이고, $X^{n-1-2m}$의 계수는 $a_{n-1-2m}$입니다. 여기서 범위 밖의 계수는 $0$입니다.
:::

:::proof
**(1)** $\mathsf{D}(p)$의 $(1, 1)$ 성분은 $a_{n-2+1} = a_{n-1}$이므로 $\Delta_1(p) = a_{n-1}$이다. $c = a_n/a_{n-1}$로 두고 $q$의 $X^k$의 계수를 $b_k$로 쓴다($k < 0$이거나 $k > n - 1$이면 $b_k = 0$). 루스 단계의 정의에 의해 모든 정수 $m$에서
$$
\begin{aligned}
b_{n-1-2m} &= a_{n-1-2m}, \\
b_{n-2m} &= a_{n-2m} - ca_{n-1-2m}
\end{aligned}
$$
이다. $m = 0$이면 둘째 식의 오른쪽이 $a_n - ca_{n-1} = 0$이고, $m < 0$이면 첨자가 모두 $n$보다 크므로 양변이 $0$이며, 첨자가 음수일 때도 양변이 $0$이다.

$\mathsf{D}(p)$의 $2i$행에서 $2i - 1$행의 $c$배를 빼는 일을 $2i \le n$인 모든 $i$에 대하여 한다. $2i$행의 $j$열 성분은
$$
\begin{aligned}
&a_{n-2(j-i)} - ca_{n-1-2(j-i)} \\
&\quad = b_{n-2(j-i)} = b_{n-2j+2i}
\end{aligned}
$$
가 되고, $2i - 1$행의 $j$열 성분 $a_{n-1-2(j-i)}$는 $b_{n-2j+(2i-1)}$과 같다. 따라서 새 행렬의 $(i, j)$ 성분은 언제나 $b_{n-2j+i}$이다. 어느 행에서나 그보다 위에 있는 행만 뺐으므로 처음 $k$개의 행과 열로 만든 부분에도 같은 연산을 한 셈이고, 그 행렬식은 $\Delta_k(p)$ 그대로이다.

새 행렬의 첫 열은 $b_{n-2+i}$이므로 $i = 1$에서 $b_{n-1} = a_{n-1}$이고 $i \ge 2$에서 $0$이다. 첫 행과 첫 열을 뺀 나머지의 $(i, j)$ 성분은 $b_{n-2(j+1)+(i+1)} = b_{(n-1)-2j+i}$이고, 이것은 차수가 $n - 1$인 $q$의 배열행렬 $\mathsf{D}(q)$의 $(i, j)$ 성분이다. 처음 $k$개의 행과 열로 만든 부분을 첫 열에 대하여 전개하면([[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (7)) $\Delta_k(p) = a_{n-1}\Delta_{k-1}(q)$이다.

**(2)** $n$에 대한 귀납법으로 보인다. $n = 1$이면 $\Delta_1(p) = a_0$이고, $p = a_1X + a_0$의 근은 $-a_0/a_1$이므로 $a_1 > 0$일 때 $p$가 후르비츠 다항식인 것은 $a_0 > 0$과 같다. $n \ge 2$이고 차수가 $n - 1$일 때 성립한다고 하자. [[routh-reduction|루스의 차수 줄이기]]의 (4)에 의해 $p$가 후르비츠 다항식인 것은 $a_{n-1} > 0$이고 $q$가 후르비츠 다항식인 것과 같다. $a_{n-1} > 0$이면 이것이 $q$의 최고차계수이므로 귀납 가정에 의해 $q$가 후르비츠 다항식인 것은 $\Delta_1(q), \dots, \Delta_{n-1}(q)$가 모두 양수인 것과 같다. $\Delta_1(p) = a_{n-1}$이고 (1)에 의해 $\Delta_k(p) = a_{n-1}\Delta_{k-1}(q)$이므로, 둘을 합친 조건은 $\Delta_1(p), \dots, \Delta_n(p)$가 모두 양수라는 것과 같다.

**(3)** $n = 2$이면 $\mathsf{D}(p) = \begin{pmatrix} a_1 & 0 \\ a_2 & a_0 \end{pmatrix}$이므로 $\Delta_1 = a_1$, $\Delta_2 = a_1a_0$이고 (i)을 얻는다. $n = 3$이면
$$
\mathsf{D}(p) =
\begin{pmatrix}
a_2 & a_0 & 0 \\
a_3 & a_1 & 0 \\
0 & a_2 & a_0
\end{pmatrix}
$$
이므로 $\Delta_1 = a_2$, $\Delta_2 = a_2a_1 - a_3a_0$, $\Delta_3 = a_0\Delta_2$이고 (ii)를 얻는다. $n = 4$이면
$$
\mathsf{D}(p) =
\begin{pmatrix}
a_3 & a_1 & 0 & 0 \\
a_4 & a_2 & a_0 & 0 \\
0 & a_3 & a_1 & 0 \\
0 & a_4 & a_2 & a_0
\end{pmatrix}
$$
이므로 $\Delta_1 = a_3$, $\Delta_2 = a_3a_2 - a_4a_1$이고
$$
\begin{aligned}
\Delta_3 &= a_1\Delta_2 - a_3^2a_0 \\
&= a_1a_2a_3 - a_1^2a_4 - a_3^2a_0, \\
\Delta_4 &= a_0\Delta_3
\end{aligned}
$$
이다. $p$가 후르비츠 다항식이면 루스의 차수 줄이기의 (3)에 의해 계수가 모두 양수이고 (2)에 의해 $\Delta_3 > 0$이다. 거꾸로 (iii)의 조건이 성립하면 $\Delta_1 > 0$, $\Delta_3 > 0$, $\Delta_4 > 0$이고, $a_1\Delta_2 = \Delta_3 + a_3^2a_0 > 0$에서 $\Delta_2 > 0$이므로 (2)에 의해 $p$는 후르비츠 다항식이다.
:::

## 예시와 반례

:::example[감쇠가 있는 진동자]
$mx'' + bx' + kx = 0$의 특성다항식은 $mX^2 + bX + k$입니다. $m > 0$일 때 (3)의 (i)은 $b > 0$이고 $k > 0$이라는 것입니다. 마찰과 복원력이 모두 있어야 안정하다는 말입니다.
:::

:::example[사차식의 조건 확인]
$p = (X + 1)^4 = X^4 + 4X^3 + 6X^2 + 4X + 1$이면 $a_1a_2a_3 = 96$이고 $a_1^2a_4 + a_3^2a_0 = 16 + 16 = 32$이므로 (iii)이 성립합니다. $\Delta_1, \dots, \Delta_4$는 $4$, $20$, $64$, $64$입니다.
:::

:::counterexample[마지막 행렬식만 보는 경우]
$p = X^2 - X - 1$이면 $\Delta_1 = -1$이고 $\Delta_2 = (-1)(-1) = 1 > 0$입니다. $\Delta_2$가 양수이지만 $p$는 양수인 근을 가집니다. 소행렬식을 처음부터 모두 보아야 합니다.
:::

## 확인 질문

:::check[$n = 3$이고 (ii)의 조건이 성립하면 $a_1$의 부호는 무엇인가? 조건에 적혀 있지 않은 까닭은?]
$a_2a_1 > a_3a_0 > 0$이고 $a_2 > 0$이므로 $a_1 > 0$입니다. 다른 조건에서 나오기 때문에 따로 적지 않았습니다.
:::

:::check[$a_n < 0$이면 (2)를 어떻게 쓰는가?]
$-p$에 씁니다. $p$와 $-p$는 근이 같고 $-p$의 최고차계수는 양수입니다.
:::
