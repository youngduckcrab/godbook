---
title: 열대 초평면과 n−1 개의 점
title_en: Tropical Hyperplanes and n−1 Points
aliases: [열대 초평면, 두 점을 지나는 열대 직선, 열대 크라메르 공식, tropical hyperplane, tropical line through two points, tropical Cramer's rule]
kind: theorem
field: algebraic-geometry
msc: ["14T10", "15A80"]
level: undergrad
summary: 일차식의 최솟값이 두 자리 이상에서 나오는 점들의 집합이 열대 초평면이다. n − 1 개의 점을 지나는 열대 초평면을 열대 소행렬식으로 바로 쓸 수 있고, n = 3 이면 두 점을 지나는 열대 직선의 식이 나온다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, minor-matrix, symmetric-group, tropical-semiring, tropical-determinant]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "5절 Solving linear equations using Cramer's rule, Theorem 5.3 과 그 앞의 식 (11), (12), p.18; 2절, Example 2.4, p.5; 7절 Incidence Theorems and Tropical Cinderella, stable join 의 정의, p.26"
    checked: original
    note: "출처는 k × n 행렬의 행들이 정하는 k 개의 열대 초평면의 교집합 (12) 안에, 열대 k × k 소행렬식으로 쓴 안정한 교집합 (11) 이 들어 있다는 것을 보인다. k = n − 1 이면 (11) 은 소행렬식을 좌표로 하는 한 점이고, 점과 계수의 역할을 바꾸면((1)의 (ii)) 이 항목의 (2)가 된다. 이 항목은 두 행이 같은 행렬의 최소 치환이 짝을 이룬다는 것으로 바로 증명한다. 안정하다는 것과 유일성은 다루지 않는다. 평면의 열대 직선이 한 점에서 나가는 세 반직선이라는 (3)의 (i)은 Example 2.4 이고, (3)의 (ii)의 세 계수는 p.26 에서 열대 외적으로 정한 두 점의 stable join 의 계수와 같다. 반례 '두 점을 지나는 열대 직선이 여럿인 예'는 두 점을 지나는 열대 직선이 무한히 많을 수 있고 그때에도 정해진 하나를 고른다는 p.26 의 설명과 같은 발상이다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "5절 Linear Spaces, 첫 문단, p.11; 3절 Curves, 직선의 예, p.7, Fact 4, p.7–8"
    checked: original
    note: "열대 초평면의 정의의 출처이다. p.7 은 평면의 직선이 점 (c − a, c − b) 에서 북쪽, 동쪽, 남서쪽으로 나가는 세 반직선이라고 적으며, (3)의 (i)과 같다. Fact 4 는 일반적인 위치의 두 점을 지나는 직선이 하나뿐이라고 증명 없이 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n \ge 2$인 자연수이고, $\oplus$와 $\odot$은 [[tropical-semiring|열대 연산]]이다. 열대 행렬식 $\operatorname{tdet}$은 [[tropical-determinant|열대 행렬식]]의 것이다.

**열대 초평면.** 실수 $t_1, \dots, t_n$에 대하여 $t_i = \min_k t_k$인 $i$가 둘 이상일 때 "$t_1, \dots, t_n$의 최솟값이 두 번 이상 나온다"고 한다. $a \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
&\mathsf{H}(a) = \{x \in \mathbb{R}^n : \\
&\quad a_1 + x_1, \dots, a_n + x_n\text{의} \\
&\quad \text{최솟값이 두 번 이상 나온다}\}
\end{aligned}
$$
를 $a$가 정하는 **열대 초평면**(tropical hyperplane)이라 한다. 곧 열대 일차식 $(a_1 \odot x_1) \oplus \cdots \oplus (a_n \odot x_n)$의 최솟값이 둘 이상의 항에서 나오는 점들의 집합이다.

**열대 직선.** 실수 $\alpha$, $\beta$, $\gamma$에 대하여 $\alpha + x$, $\beta + y$, $\gamma$의 최솟값이 두 번 이상 나오는 $(x, y) \in \mathbb{R}^2$ 전체의 집합을 이 항목에서 평면의 **열대 직선**이라 한다. $(x, y)$가 그 위에 있는 것은 정확히 $(x, y, 0) \in \mathsf{H}((\alpha, \beta, \gamma))$일 때이다.

1. (기본 성질) $a, a', x \in \mathbb{R}^n$이다.
   - (i) $x \in \mathsf{H}(a)$이고 $c$가 실수이면 $x + c(1, \dots, 1) \in \mathsf{H}(a)$이다.
   - (ii) $x \in \mathsf{H}(a)$인 것은 정확히 $a \in \mathsf{H}(x)$일 때이다.
   - (iii) $\mathsf{H}(a) = \mathsf{H}(a')$인 것은 정확히 $a'_1 - a_1 = \cdots = a'_n - a_n$일 때이다.
2. ($n - 1$개의 점을 지나는 초평면) $p_1, \dots, p_{n-1} \in \mathbb{R}^n$이고, $M$은 $i$번째 행이 $p_i$인 $(n-1) \times n$ 실수 행렬이다. $M$에서 $j$번째 열을 지운 $(n-1) \times (n-1)$ 행렬의 열대 행렬식을 $a_j$라 하고 $a = (a_1, \dots, a_n)$이라 하면, $p_1, \dots, p_{n-1} \in \mathsf{H}(a)$이다.
3. (평면의 열대 직선)
   - (i) $\alpha$, $\beta$, $\gamma$가 정하는 열대 직선은 점 $(p, q) = (\gamma - \alpha, \gamma - \beta)$에서 나가는 세 반직선 $\{(p + t, q)\}$, $\{(p, q + t)\}$, $\{(p - t, q - t)\}$ ($t \ge 0$)의 합집합이다.
   - (ii) 두 점 $(x_1, y_1)$, $(x_2, y_2)$는
     $$
     \begin{gathered}
     \alpha = \min(y_1, y_2), \\
     \beta = \min(x_1, x_2), \\
     \gamma = \min(x_1 + y_2,\, x_2 + y_1)
     \end{gathered}
     $$
     이 정하는 열대 직선 위에 있다.
:::

:::english
Let $n \ge 2$. For $a \in \mathbb{R}^n$ the **tropical hyperplane** $\mathsf{H}(a)$ is the set of $x \in \mathbb{R}^n$ for which the minimum of $a_1 + x_1, \dots, a_n + x_n$ is attained at least twice. For real $\alpha, \beta, \gamma$, the set of $(x, y) \in \mathbb{R}^2$ for which the minimum of $\alpha + x$, $\beta + y$, $\gamma$ is attained at least twice is called a **tropical line** in the plane; $(x, y)$ lies on it exactly when $(x, y, 0) \in \mathsf{H}((\alpha, \beta, \gamma))$. (1) (i) If $x \in \mathsf{H}(a)$, then $x + c(1, \dots, 1) \in \mathsf{H}(a)$ for all real $c$. (ii) $x \in \mathsf{H}(a)$ if and only if $a \in \mathsf{H}(x)$. (iii) $\mathsf{H}(a) = \mathsf{H}(a')$ if and only if $a'_1 - a_1 = \cdots = a'_n - a_n$. (2) Let $p_1, \dots, p_{n-1} \in \mathbb{R}^n$ be the rows of the $(n-1) \times n$ matrix $M$, and let $a_j$ be the tropical determinant of $M$ with column $j$ removed. Then $p_1, \dots, p_{n-1} \in \mathsf{H}(a)$. (3) (i) The tropical line given by $\alpha, \beta, \gamma$ is the union of the three rays $\{(p + t, q)\}$, $\{(p, q + t)\}$, $\{(p - t, q - t)\}$, $t \ge 0$, from the point $(p, q) = (\gamma - \alpha, \gamma - \beta)$. (ii) The points $(x_1, y_1)$ and $(x_2, y_2)$ lie on the tropical line given by $\alpha = \min(y_1, y_2)$, $\beta = \min(x_1, x_2)$, $\gamma = \min(x_1 + y_2, x_2 + y_1)$.
:::

## 직관

보통의 초평면은 일차식 $a_1x_1 + \cdots + a_nx_n$이 $0$이 되는 점들입니다. 각 항이 아주 작은 양수 $\varepsilon$의 거듭제곱 $\varepsilon^{t_i}$에 $0$이 아닌 상수를 곱한 것이라고 해 봅시다. 지수 $t_i$가 가장 작은 항이 하나뿐이면 그 항이 나머지를 모두 합한 것보다 훨씬 커서 지워질 수 없고, 합은 $0$이 되지 못합니다. 열대 초평면의 조건은 이 필요조건만 남긴 것입니다. 지수가 가장 작은 항이 둘 이상이어야 합니다.

평면에서 그려 보면 열대 직선은 한 점에서 세 방향으로 뻗은 반직선의 모임입니다. 오른쪽, 위쪽, 그리고 왼쪽 아래 대각선 방향입니다. 모든 열대 직선은 이 그림 하나를 평행이동한 것이고, (1)의 (iii)은 중심이 다르면 다른 직선이라는 것을 일반적인 차원에서 말합니다.

보통의 두 점을 지나는 직선의 계수가 $2 \times 2$ 소행렬식으로 나오듯이, 열대에서도 소행렬식의 열대판이 답을 줍니다. 까닭도 비슷합니다. 점 $p_i$를 행렬의 맨 위에 한 번 더 적으면 두 행이 같은 행렬이 되고, 두 행이 같으면 두 행의 역할을 바꾼 치환이 언제나 짝으로 나타나므로 최솟값이 두 번 나옵니다.

## 증명

:::idea
$M$의 맨 위에 $p_i$를 덧붙인 $n \times n$ 행렬의 첫째 행 전개가 $\min_j (p_{ij} + a_j)$이다. 두 행이 같으므로 최소 치환이 짝으로 나오고, 짝은 첫째 행에서 서로 다른 열을 고른다.
:::

:::hint
(1)의 (iii)에서는 $a'_k - a_k$가 가장 작은 $p$와 가장 큰 $q$를 잡아, $a_p + x_p$와 $a_q + x_q$만 $0$이고 나머지는 큰 점 $x$를 시험해 보세요.
:::

:::proof
**(1)** (i) 모든 항에 같은 수 $c$가 더해지므로 최솟값이 나오는 자리는 그대로이다. (ii) 두 조건은 모두 $a_1 + x_1, \dots, a_n + x_n$의 최솟값이 두 번 이상 나온다는 것이다. (iii) 차가 모두 같으면 (i)과 (ii)에 의해 $\mathsf{H}(a) = \mathsf{H}(a')$이다. 차 $e_k = a'_k - a_k$가 모두 같지는 않다고 하자. $e_p$가 가장 작고 $e_q$가 가장 큰 번호 $p$, $q$를 잡으면 $e_p < e_q$이다. $x_p = -a_p$, $x_q = -a_q$, 나머지 $k$에서 $x_k = 1 - a_k$로 둔다. $a_k + x_k$의 값은 $p$, $q$에서 $0$이고 나머지에서 $1$이므로 $x \in \mathsf{H}(a)$이다. $a'_k + x_k$의 값은 $p$에서 $e_p$, $q$에서 $e_q > e_p$, 나머지에서 $e_k + 1 > e_p$이므로 최솟값은 $p$에서만 나오고 $x \notin \mathsf{H}(a')$이다.

**(2)** $i$를 정하고, 첫째 행이 $p_i$이고 $h + 1$번째 행이 $p_h$ ($1 \le h \le n - 1$)인 $n \times n$ 행렬을 $M'$이라 하자. $M'$에서 첫째 행과 $j$번째 열을 지우면 $M$에서 $j$번째 열을 지운 행렬이다. $p_i$의 $j$번째 성분을 $p_{ij}$라 하면, 열대 행렬식의 (3)의 행 전개에 의해
$$
\operatorname{tdet} M' = \min_{1 \le j \le n} (p_{ij} + a_j)
$$
이고, 최솟값이 $j$에서 나오는 것은 정확히 $\sigma(1) = j$인 $M'$의 최소 치환 $\sigma$가 있을 때이다. $\sigma$를 $M'$의 최소 치환이라 하고, $1$과 $i + 1$을 맞바꾸는 치환을 $\theta$라 하자. $M'$의 첫째 행과 $i + 1$번째 행이 같으므로 $w_{M'}(\sigma\theta) = w_{M'}(\sigma)$이고, $\sigma\theta$도 최소 치환이다. $(\sigma\theta)(1) = \sigma(i + 1) \ne \sigma(1)$이므로 최솟값은 $j = \sigma(1)$과 $j = \sigma(i+1)$에서 나온다. 따라서 $p_i \in \mathsf{H}(a)$이다.

**(3)** (i) $x = p + s$, $y = q + r$로 쓰면 세 값은 $\gamma + s$, $\gamma + r$, $\gamma$이다. 최솟값이 두 번 이상 나오는 것은 $s = r \le 0$이거나 $s = 0 \le r$이거나 $r = 0 \le s$일 때이다. 이것이 차례로 셋째, 둘째, 첫째 반직선이다.

(ii) $n = 3$이고 $p_1 = (x_1, y_1, 0)$, $p_2 = (x_2, y_2, 0)$으로 두고 (2)를 쓴다. 첫째, 둘째, 셋째 열을 지운 $2 \times 2$ 행렬의 열대 행렬식은 차례로 $\min(y_1 + 0,\ 0 + y_2)$, $\min(x_1 + 0,\ 0 + x_2)$, $\min(x_1 + y_2,\ y_1 + x_2)$이고, 이것이 $\alpha$, $\beta$, $\gamma$이다.
:::

## 예시와 반례

:::example[두 점을 지나는 열대 직선]
$(0, 0)$과 $(3, 1)$을 (3)에 넣으면 $\alpha = 0$, $\beta = 0$, $\gamma = \min(0 + 1,\ 3 + 0) = 1$입니다. 중심은 $(1, 1)$입니다. $(3, 1)$은 중심에서 오른쪽으로 $2$만큼 간 점이고, $(0, 0)$은 중심에서 왼쪽 아래로 $1$만큼 간 점입니다.
:::

:::counterexample[두 점을 지나는 열대 직선이 여럿인 예]
$(0, 0)$과 $(2, 0)$은 모두 $y = 0$ 위에 있습니다. 중심이 $(p, 0)$이고 $p \le 0$인 열대 직선은 모두 오른쪽 반직선이 두 점을 지납니다. (3)의 식은 $\alpha = 0$, $\beta = 0$, $\gamma = 0$을 주므로 중심이 $(0, 0)$인 것을 고릅니다.
:::

## 확인 질문

:::check[$n = 2$이면 열대 초평면은 무엇인가?]
$a_1 + x_1 = a_2 + x_2$인 점들, 곧 $x_1 - x_2 = a_2 - a_1$인 보통의 직선입니다. (2)는 점 $p_1 = (s, t)$에 대하여 $a = (t, s)$를 주고, 실제로 $t + s = s + t$입니다.
:::

:::check[모든 성분이 같은 점 $n - 1$개를 (2)에 넣으면 어떤 초평면이 나오는가?]
$p_i = (c_i, \dots, c_i)$이면 어느 열을 지우든 모든 치환의 합이 $c_1 + \cdots + c_{n-1}$이므로 $a$의 성분이 모두 같습니다. (1)의 (iii)에 의해 $\mathsf{H}(a) = \mathsf{H}(0)$, 곧 $x_1, \dots, x_n$의 최솟값이 두 번 이상 나오는 점들의 집합입니다.
:::
