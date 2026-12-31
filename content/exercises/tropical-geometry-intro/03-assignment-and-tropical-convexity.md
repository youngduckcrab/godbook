---
written_by: Claude
status: reviewed
sources:
  - ref: develin-sturmfels-tropical-convexity
    loc: 3절, Proposition 18과 그 뒤의 설명, p.9
added: 2026-12-31
---

:::exercise[네 사람의 배정을 퍼텐셜로 확인하기]
$$
A = \begin{pmatrix} 3 & 2 & 4 & 5 \\ 6 & 1 & 0 & 5 \\ 4 & 5 & 2 & 6 \\ 6 & 7 & 5 & 6 \end{pmatrix}
$$
이고 $u = (1, 0, 2, 3)$, $v = (2, 1, 0, 3)$이라 하자.

1. $(u, v)$가 퍼텐셜임을 확인하고, $\operatorname{tdet} A$와 최소 치환을 모두 구하라.
2. $\varepsilon > 0$이라 하자. $a_{11}$을 $3 + \varepsilon$으로 바꾼 행렬과 $3 - \varepsilon$으로 바꾼 행렬의 열대 행렬식을 구하고, 열대 특이인지 말하라.
:::

:::solution
**1.** $u_i + v_j$의 표는
$$
\begin{pmatrix} 3 & 2 & 1 & 4 \\ 2 & 1 & 0 & 3 \\ 4 & 3 & 2 & 5 \\ 5 & 4 & 3 & 6 \end{pmatrix}
$$
이고 모든 자리에서 $A$의 성분 이하이므로 $(u, v)$는 [[potentials-for-the-assignment-problem|배정 문제의 퍼텐셜]]이다. 등호가 되는 자리는 $(1,1)$, $(1,2)$, $(2,2)$, $(2,3)$, $(3,1)$, $(3,3)$, $(4,4)$이다.

이 자리만 쓰는 치환을 찾는다. $\sigma(4) = 4$이다. $\sigma(1) = 1$이면 $\sigma(3) = 3$이고 $\sigma(2) = 2$이다. $\sigma(1) = 2$이면 $\sigma(2) = 3$이고 $\sigma(3) = 1$이다. 따라서 항등치환과, $1 \to 2 \to 3 \to 1$이고 $4$를 그대로 두는 치환 둘이다. 퍼텐셜 항목의 (3)의 (ii)에 의해 이들은 최소 치환이고 $\operatorname{tdet} A = (1 + 0 + 2 + 3) + (2 + 1 + 0 + 3) = 12$이다. (3)의 (i)에 의해 다른 최소 치환은 없다. 실제로 $3 + 1 + 2 + 6 = 12$이고 $2 + 0 + 4 + 6 = 12$이다.

**2.** $a_{11}$을 $3 + \varepsilon$으로 바꾸면 $(u, v)$는 여전히 퍼텐셜이고 $(1, 1)$에서만 등호가 사라진다. $1 \to 2 \to 3 \to 1$인 치환은 등호가 되는 자리만 쓰므로 (3)에 의해 열대 행렬식은 $12$이고 최소 치환은 이것 하나이다. 열대 특이가 아니다.

$a_{11}$을 $3 - \varepsilon$으로 바꾸면 $\sigma(1) = 1$인 치환의 합만 $\varepsilon$만큼 줄어든다. 항등치환의 합은 $12 - \varepsilon$이다. $\sigma(1) = 1$인 다른 치환은 원래 최소 치환이 아니어서 합이 $12$보다 컸으므로 이제 $12 - \varepsilon$보다 크고, $\sigma(1) \ne 1$인 치환의 합은 $12$ 이상 그대로이다. 따라서 열대 행렬식은 $12 - \varepsilon$이고 최소 치환은 항등치환 하나이다. 역시 열대 특이가 아니다.
:::

:::exercise[어떻게 맡겨도 비용이 같은 배정]
$A$가 $n \times n$ 실수 행렬이라 하자.

1. 모든 $\sigma \in S_n$에서 $w_A(\sigma)$가 같은 것은 정확히, $u, v \in \mathbb{R}^n$이 있어 모든 $i$, $j$에서 $a_{ij} = u_i + v_j$일 때임을 보여라.
2. 모든 $\sigma$에서 $w_A(\sigma)$가 같은 것은 정확히 모든 $i$, $j$, $k$, $l$에서 $a_{ij} + a_{kl} = a_{il} + a_{kj}$일 때임을 보여라.
:::

:::solution
**1.** $a_{ij} = u_i + v_j$이면 $w_A(\sigma) = \sum_i u_i + \sum_i v_{\sigma(i)} = \sum_i (u_i + v_i)$이고 $\sigma$에 상관없다.

거꾸로 모든 $w_A(\sigma)$가 같으면 모든 치환이 최소 치환이다. [[potentials-for-the-assignment-problem|배정 문제의 퍼텐셜]]의 (2)에 의해 $\sum_i (u_i + v_i) = \operatorname{tdet} A$인 퍼텐셜 $(u, v)$가 있고, (3)의 (i)에 의해 모든 $\sigma \in S_n$과 모든 $i$에서 $a_{i\sigma(i)} = u_i + v_{\sigma(i)}$이다. $i$, $j$가 주어지면 $\sigma(i) = j$인 치환이 있으므로($i = j$이면 항등치환, 아니면 $i$와 $j$를 맞바꾸는 치환) $a_{ij} = u_i + v_j$이다.

**2.** 모든 $w_A(\sigma)$가 같으면 1의 $u$, $v$에 대하여 양쪽이 모두 $u_i + v_j + u_k + v_l$이다. 거꾸로 등식이 성립한다고 하자. $u_i = a_{i1}$, $v_j = a_{1j} - a_{11}$로 두면, 등식에서 $k = l = 1$로 두어 $a_{ij} + a_{11} = a_{i1} + a_{1j}$, 곧 $a_{ij} = u_i + v_j$를 얻는다. 이제 1을 쓴다.
:::

:::exercise[성분 하나의 값이 배정을 바꾸는 순간]
$n \ge 2$이고 $A$는 $n \times n$ 실수 행렬이며 $p, q \in \{1, \dots, n\}$이다. 실수 $t$에 대하여 $A$의 $(p, q)$ 성분을 $t$로 바꾼 행렬을 $A_t$라 하자.

1. $t$에 상관없는 실수 $\mu$, $\gamma$가 있어 모든 $t$에서 $\operatorname{tdet} A_t = \min\{t + \mu, \gamma\}$임을 보여라.
2. $t = \gamma - \mu$이면 $A_t$는 열대 특이임을 보여라. 따라서 어떤 자리든 성분 하나만 바꾸어 열대 특이 행렬을 만들 수 있다.
3. $A_t = \begin{pmatrix} t & 3 & 5 \\ 2 & 1 & 4 \\ 6 & 2 & 3 \end{pmatrix}$가 열대 특이인 $t$를 모두 구하라.
:::

:::solution
**1.** [[tropical-determinant|열대 행렬식]]의 (3)을 $p$번째 행에 쓴다. $p$번째 행을 지운 소행렬 $A_t^{(p,j)}$에는 $t$가 나오지 않으므로 $A^{(p,j)}$와 같다. $\mu = \operatorname{tdet} A^{(p,q)}$로, $\gamma$를 $j \ne q$인 $j$에 걸친 $a_{pj} + \operatorname{tdet} A^{(p,j)}$의 최솟값으로 두면 된다. $n \ge 2$이므로 $j \ne q$인 $j$가 있다.

**2.** $t + \mu = \gamma$이면 행 전개의 최솟값이 $j = q$에서도, 어떤 $j' \ne q$에서도 얻어진다. 열대 행렬식의 (3)의 뒷부분에 의해 $\sigma(p) = q$인 최소 치환과 $\sigma'(p) = j'$인 최소 치환이 있고, 둘은 서로 다르다.

**3.** 여섯 치환의 합은 $\sigma(1) = 1$일 때 $t + 1 + 3 = t + 4$와 $t + 4 + 2 = t + 6$, $\sigma(1) = 2$일 때 $3 + 2 + 3 = 8$과 $3 + 4 + 6 = 13$, $\sigma(1) = 3$일 때 $5 + 2 + 2 = 9$와 $5 + 1 + 6 = 12$이다. 최솟값은 $\min\{t + 4, 8\}$이다. $t + 6$은 $t + 4$보다 크고 $13, 9, 12$는 $8$보다 크므로, 최솟값이 두 치환에서 나오는 것은 정확히 $t + 4 = 8$일 때이다. 답은 $t = 4$ 하나이다. 비용 $t$가 $4$보다 작은 동안은 항등치환이 가장 싸고, $4$를 넘으면 $1$과 $2$가 일을 맞바꾸는 것이 가장 싸다.
:::

:::exercise[두 점과 함께 한 열대 직선에 놓이는 셋째 점]
평면의 세 점 $(x_1, y_1)$, $(x_2, y_2)$, $(p, q)$가 모두 놓이는 열대 직선이 있는지를 묻는다.

1. 그런 열대 직선이 있는 것은 정확히 세 행이 $(x_1, y_1, 0)$, $(x_2, y_2, 0)$, $(p, q, 0)$인 $3 \times 3$ 행렬이 열대 특이일 때임을 보여라.
2. 두 점이 $(0, 0)$, $(4, 1)$일 때 셋째 점 $(p, q)$ 전체의 집합을 구하라.
3. 두 점이 $(0, 0)$, $(4, 0)$일 때는 어떤가?
:::

:::solution
**1.** [[tropical-hyperplane|열대 초평면]]의 정의에 의해 $(x, y)$가 $\alpha$, $\beta$, $\gamma$가 정하는 열대 직선 위에 있는 것은 $(x, y, 0) \in \mathsf{H}((\alpha, \beta, \gamma))$인 것과 같다. 따라서 그런 열대 직선이 있는 것은 세 행이 모두 $\mathsf{H}(a)$에 있는 $a \in \mathbb{R}^3$이 있는 것과 같고, [[tropically-singular-matrix|열대 특이 행렬의 판정]]에 의해 행렬이 열대 특이인 것과 같다.

**2.** 세 행은 $(0, 0, 0)$, $(4, 1, 0)$, $(p, q, 0)$이다. 여섯 치환의 합은 $\sigma(1) = 1$일 때 $1$과 $q$, $\sigma(1) = 2$일 때 $4$와 $p$, $\sigma(1) = 3$일 때 $4 + q$와 $1 + p$이다. $4 > 1$, $4 + q > q$, $1 + p > p$이므로 이 셋은 최솟값이 될 수 없다. 따라서 열대 특이인 것은 정확히 $1, p, q$의 최솟값이 두 번 이상 나올 때이다. 곧 $(p, q)$ 전체의 집합은 $\alpha = \beta = 0$, $\gamma = 1$이 정하는 열대 직선이고, 열대 초평면의 (3)의 (i)에 의해 그 중심은 $(1, 1)$이다. 셋째 점은 이 직선 하나 위에 있어야 한다.

**3.** 세 행은 $(0, 0, 0)$, $(4, 0, 0)$, $(p, q, 0)$이고 합은 같은 순서로 $0$과 $q$, $4$와 $p$, $4 + q$와 $p$이다. $4$와 $4 + q$는 최솟값이 될 수 없고 $p$는 두 치환에서 나온다. 그러므로 열대 특이인 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.

- $p \le 0$이고 $p \le q$이다. 이때 최솟값은 $p$이고 두 번 이상 나온다.
- $p > \min\{0, q\}$이고 $q = 0$이다. 곧 $q = 0$이고 $p > 0$이다.

답은 $\{(p, q) : p \le 0,\ p \le q\}$와 반직선 $\{(p, 0) : p > 0\}$의 합집합이다. 앞의 집합은 넓이가 있는 영역이다. 두 점이 가로로 나란하면 두 점을 지나는 열대 직선이 하나로 정해지지 않고, 그 직선들이 모여 이 영역을 채운다.
:::

:::exercise[사영을 구하고 반공간으로 떼어 놓기]
$v_1 = (0, 0, 0)$, $v_2 = (1, 4, 0)$, $v_3 = (5, 2, 0)$이고 $P = \operatorname{tconv}\{v_1, v_2, v_3\}$이라 하자.

1. $x = (3, 1, 0)$에 대하여 $\pi(x)$를 구하고 $x \notin P$임을 보여라. $P$를 포함하고 $x$를 포함하지 않는 열대 볼록집합을 [[tropical-projection-and-separation|열대 볼록 껍질의 판정과 분리]]의 (4)의 꼴로 적어라.
2. $y = (2, 2, 0)$이 $P$에 듦을 보이고, $y \in \operatorname{tconv}\{v_i : i \in I\}$인 $I \subset \{1, 2, 3\}$를 모두 구하라.
:::

:::solution
**1.** $x - v_1 = (3, 1, 0)$, $x - v_2 = (2, -3, 0)$, $x - v_3 = (-2, -1, 0)$이므로 $\lambda_1(x) = 3$, $\lambda_2(x) = 2$, $\lambda_3(x) = 0$이다. 따라서
$$
\begin{aligned}
\pi(x) &= \min\{(3, 3, 3), (3, 6, 2), \\
&\qquad\qquad (5, 2, 0)\} \\
&= (3, 2, 0)
\end{aligned}
$$
이다(최솟값은 성분마다 잡는다). $\pi(x) \ne x$이므로 분리 항목의 (1)에 의해 $x \notin P$이다.

최댓값이 나온 좌표는 차례로 첫째, 첫째, 셋째이고 둘째 좌표는 나오지 않는다. $j = 2$로 두면
$$
\begin{aligned}
H = \{z \in \mathbb{R}^3 :\ &\min(z_1 - 3,\ z_3) \\
&< z_2 - 1\}
\end{aligned}
$$
이다. $v_1$에서 $-3 < -1$, $v_2$에서 $-2 < 3$, $v_3$에서 $0 < 1$이므로 모든 $v_i$가 (4)의 (ii)의 조건을 만족한다. 따라서 $H$는 열대 볼록집합이고 $P \subset H$이며 $x \notin H$이다.

**2.** $y - v_1 = (2, 2, 0)$의 최댓값은 첫째와 둘째 좌표에서, $y - v_2 = (1, -2, 0)$의 최댓값은 첫째 좌표에서, $y - v_3 = (-3, 0, 0)$의 최댓값은 둘째와 셋째 좌표에서 나온다. 분리 항목의 (2)를 $\{v_i : i \in I\}$에 쓰면, $y$가 그 껍질에 드는 것은 정확히 $i \in I$의 좌표들을 모으면 $1, 2, 3$이 모두 나올 때이다. 셋째 좌표는 $v_3$에서만 나오므로 $3 \in I$여야 하고, 첫째 좌표는 $v_1$이나 $v_2$에서 나오므로 $1 \in I$이거나 $2 \in I$여야 한다. 둘째 좌표는 $v_3$에서 이미 나온다. 답은 $\{1, 3\}$, $\{2, 3\}$, $\{1, 2, 3\}$이다. 특히 $y \in P$이고, 껍질을 만드는 점을 고르는 방법은 하나가 아니다.
:::

:::exercise[곱의 열대 행렬식]
$A$, $B$는 $n \times n$ 실수 행렬이고 $C = A \odot B$이다.

1. $\operatorname{tdet} C \le \operatorname{tdet} A + \operatorname{tdet} B$임을 보여라.
2. $C$가 열대 특이가 아니면 1에서 등호가 성립함을 보여라.
3. $C$가 열대 특이가 아니면 $A$와 $B$도 열대 특이가 아님을 보여라.
4. $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 1 & 2 \end{pmatrix}$로 3의 역이 거짓이고 1의 등호가 깨질 수 있음을 보여라.
:::

:::solution
$w_A(\sigma)$는 [[tropical-determinant|열대 행렬식]]의 것이다.

**1.** $\sigma, \tau \in S_n$이면 [[tropical-matrix|열대 행렬]]의 곱의 정의에 의해 모든 $i$에서 $c_{i\,\tau(\sigma(i))} \le a_{i\sigma(i)} + b_{\sigma(i)\,\tau(\sigma(i))}$이다. $i$에 걸쳐 더하면, $i$가 $1, \dots, n$을 지날 때 $\sigma(i)$도 한 번씩 지나므로
$$
w_C(\tau\sigma) \le w_A(\sigma) + w_B(\tau)
$$
이다. $\sigma$와 $\tau$를 $A$와 $B$의 최소 치환으로 잡으면 된다. 위의 부등식을 (가)라 하자.

**2.** $\rho$를 $C$의 하나뿐인 최소 치환이라 하고, $c_{i\rho(i)} = a_{ik} + b_{k\rho(i)}$인 가장 작은 $k$를 $\kappa(i)$라 하자. $\kappa$가 단사임을 보인다. $i \ne i'$이고 $\kappa(i) = \kappa(i')$이라 하자. $\rho$에서 $i$와 $i'$의 상을 맞바꾼 치환을 $\rho'$이라 하면
$$
\begin{aligned}
&c_{i\rho(i')} + c_{i'\rho(i)} \\
&\quad \le a_{i\kappa(i)} + b_{\kappa(i)\rho(i')} \\
&\qquad + a_{i'\kappa(i')} + b_{\kappa(i')\rho(i)} \\
&\quad = c_{i\rho(i)} + c_{i'\rho(i')}
\end{aligned}
$$
이다. 마지막 등식에서 $\kappa(i) = \kappa(i')$을 썼다. 따라서 $w_C(\rho') \le w_C(\rho)$이고 $\rho' \ne \rho$도 최소 치환이다. 이것은 $C$가 열대 특이가 아니라는 것에 어긋난다.

그러므로 $\kappa \in S_n$이다. $\tau = \rho\kappa^{-1}$로 두면
$$
\begin{aligned}
\operatorname{tdet} C &= \sum_{i=1}^{n} \bigl(a_{i\kappa(i)} + b_{\kappa(i)\,\tau(\kappa(i))}\bigr) \\
&= w_A(\kappa) + w_B(\tau) \\
&\ge \operatorname{tdet} A + \operatorname{tdet} B
\end{aligned}
$$
이고, 1과 합하면 등호가 성립한다. 이때 $\kappa$는 $A$의 최소 치환이고 $\tau$는 $B$의 최소 치환이다.

**3.** 2의 $\rho$, $\kappa$, $\tau$를 쓴다. $\sigma$가 $A$의 최소 치환이면 (가)에 의해 $w_C(\tau\sigma) \le \operatorname{tdet} A + \operatorname{tdet} B = \operatorname{tdet} C$이므로 $\tau\sigma$는 $C$의 최소 치환이다. 따라서 $\tau\sigma = \rho = \tau\kappa$이고 $\sigma = \kappa$이다. 곧 $A$의 최소 치환은 하나뿐이다. $\tau'$이 $B$의 최소 치환이면 $w_C(\tau'\kappa) \le \operatorname{tdet} C$이므로 $\tau'\kappa = \rho = \tau\kappa$이고 $\tau' = \tau$이다. $B$의 최소 치환도 하나뿐이다.

**4.** $A$의 두 치환의 합은 $1$과 $0$, $B$의 두 치환의 합은 $2$와 $1$이므로 둘 다 열대 특이가 아니고 $\operatorname{tdet} A = 0$, $\operatorname{tdet} B = 1$이다. $C$의 첫째 행은 $\min(0, 0 + 1) = 0$, $\min(0, 0 + 2) = 0$이고 둘째 행은 $\min(0, 1 + 1) = 0$, $\min(0, 1 + 2) = 0$이다. 성분이 모두 $0$이므로 $C$는 열대 특이이고 $\operatorname{tdet} C = 0 < 1 = \operatorname{tdet} A + \operatorname{tdet} B$이다.
:::

:::exercise[볼록이면서 열대 볼록인 집합]
$B$가 $n \times n$ 실수 행렬이고
$$
\begin{aligned}
Q = \{x \in \mathbb{R}^n :\ &\text{모든 } i, j\text{에서} \\
&x_i - x_j \le b_{ij}\}
\end{aligned}
$$
라 하자.

1. $B$에 무게가 음수인 순환이 있으면 $Q = \emptyset$임을 보여라.
2. $B$의 모든 순환의 무게가 $0$ 이상이면 $Q$는 클레이니 별 $B^*$의 $n$개의 열의 열대 볼록 껍질과 같음을 보여라.
3. $Q$는 볼록집합임을 보여라.
4. $0 \le p \le 2$, $1 \le q \le 3$, $q - p \le 2$인 점 $(p, q)$ 전체를 생각하자. $(p, q)$가 이 영역에 드는 것이 정확히 $(p, q, 0) \in \operatorname{tconv}\{w_1, w_2, w_3\}$일 때가 되도록, 셋째 성분이 $0$인 세 벡터 $w_1, w_2, w_3 \in \mathbb{R}^3$을 찾아라.
:::

:::solution
**1.** $x \in Q$이고 $c$가 길이 $l$인 순환이면, $x_{c(h-1)} - x_{c(h)} \le b_{c(h-1)c(h)}$를 $1 \le h \le l$에 걸쳐 더할 때 왼쪽이 모두 지워져 $0 \le |c|_B$이다. 따라서 무게가 음수인 순환이 있으면 $x \in Q$일 수 없다.

**2.** $B^*$의 성분을 $b^*_{ij}$로 쓴다. 모든 성분이 실수이므로 어디에서 어디로든 화살표가 있고 $b^*_{ij}$도 실수이다. $B^*$의 $k$번째 열을 $z_k$라 하자.

먼저 $z_k \in Q$이다. [[kleene-star-of-a-tropical-matrix|클레이니 별]]의 (2)에 의해 $b^*_{ik} \le b^*_{ij} + b^*_{jk} \le b_{ij} + b^*_{jk}$이기 때문이다. 다음으로 $Q$는 [[tropically-convex-set|열대 볼록집합]]이다. $x, y \in Q$, $a, c \in \mathbb{R}$이고 $z = (a \odot x) \oplus (c \odot y)$라 하자. $i$, $j$를 잡으면 $z_j$는 $a + x_j$이거나 $c + y_j$이다. 앞의 경우 $z_i \le a + x_i \le b_{ij} + a + x_j = b_{ij} + z_j$이고, 뒤의 경우 $z_i \le c + y_i \le b_{ij} + c + y_j = b_{ij} + z_j$이다. 그러므로 열대 볼록집합의 (3)에 의해 $\operatorname{tconv}\{z_1, \dots, z_n\} \subset Q$이다.

거꾸로 $x \in Q$라 하자. $i$에서 $j$로 가는 걸음을 따라 $x_{w(h-1)} - x_{w(h)} \le b_{w(h-1)w(h)}$를 더하면 $x_i - x_j \le |w|_B$이다. 클레이니 별의 (1)에 의해 $x_i \le b^*_{ij} + x_j$이고, $j = i$이면 $b^*_{ii} = 0$이므로 등호가 성립한다. 따라서 $x_i = \min_j (b^*_{ij} + x_j)$, 곧
$$
x = \bigoplus_{j=1}^{n} (x_j \odot z_j) \in \operatorname{tconv}\{z_1, \dots, z_n\}
$$
이다.

**3.** $x, y \in Q$이고 $0 \le t \le 1$이면 $(1 - t)x + ty$의 $i$번째 성분에서 $j$번째 성분을 뺀 것은 $(1 - t)(x_i - x_j) + t(y_i - y_j) \le (1 - t)b_{ij} + tb_{ij} = b_{ij}$이다.

**4.** $(p, q) = (x_1 - x_3, x_2 - x_3)$으로 읽는다. 조건은 $x_1 - x_3 \le 2$, $x_3 - x_1 \le 0$, $x_2 - x_3 \le 3$, $x_3 - x_2 \le -1$, $x_2 - x_1 \le 2$이고, 여기에 저절로 성립하는 $x_1 - x_2 \le 2 - 1 = 1$을 더해
$$
B = \begin{pmatrix} 0 & 1 & 2 \\ 2 & 0 & 3 \\ 0 & -1 & 0 \end{pmatrix}
$$
으로 둔다. 순환의 무게는 고리에서 $0$, 길이 $2$에서 $3, 2, 2$, 길이 $3$에서 $1 + 3 + 0 = 4$와 $2 - 1 + 2 = 3$으로 모두 $0$ 이상이다.

$i, j, k$가 서로 다를 때 $b_{ij} \le b_{ik} + b_{kj}$인지 본다. $1 \le 2 - 1$, $2 \le 1 + 3$, $2 \le 3 + 0$, $3 \le 2 + 2$, $0 \le -1 + 2$, $-1 \le 0 + 1$로 모두 성립한다. $k = i$이거나 $k = j$이면 등호이고, $i = j$이면 길이 $2$인 순환의 무게가 $0$ 이상이라는 것이므로 역시 성립한다. 따라서 $B \odot B = B$이고 $B \le E_3$이므로 $B^* = B$이다. 열은 $(0, 2, 0)$, $(1, 0, -1)$, $(2, 3, 0)$이다. 둘째 열에 $1$을 더해도 껍질은 같으므로(열대 볼록집합의 (1), (3)) 2에 의해 답은
$$
\begin{gathered}
w_1 = (0, 2, 0), \quad w_2 = (2, 1, 0), \\
w_3 = (2, 3, 0)
\end{gathered}
$$
이다. 영역의 귀퉁이 $(0, 1)$에 해당하는 $(0, 1, 0)$은 셋 가운데 없지만 $w_1 \oplus w_2$로 생긴다.
:::
