---
title: 아다마르 행렬
title_en: Hadamard Matrix
aliases: [Hadamard matrix, 정규형 아다마르 행렬, normalized Hadamard matrix, 아다마르 행렬의 위수, 아다마르 추측, Hadamard conjecture]
kind: theorem
field: combinatorics
msc: ["05B20", "15B34"]
level: undergrad
summary: 성분이 모두 1이나 −1이고 서로 다른 두 행이 직교하는 정사각행렬을 아다마르 행렬이라 한다. 열도 저절로 직교하고, 행과 열의 순서와 부호를 바꾸어도 아다마르 행렬이다. 위수는 1이거나 2이거나 4의 배수이다. 위수 1, 2, 4인 것을 모두 구한다.
requires: [prime-number, well-ordering-principle, real-number-arithmetic, square-root-exists, divisibility, injective-surjective-bijective, finite-set, number-of-elements-is-unique, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, transpose, invertible-matrix, one-sided-inverse-of-square-matrix, orthogonal-matrix]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.4절 Hadamard Matrices, 정의 p.197, 행과 열의 순서와 부호 바꾸기와 정규형 p.198–199, 위수의 조건과 추측 p.199–200"
    checked: original
    note: "정의가 같다. 출처는 절댓값이 1 인 복소수를 성분으로 하는 더 넓은 정의도 두지만 이 항목은 성분이 1 이나 −1 인 것만 다룬다. (3)의 정규형은 출처가 normalized 라 부르는 것이다. 출처는 위수의 조건을 정규형의 처음 세 행에서 네 가지 부호 쌍의 개수를 미지수로 하는 연립방정식을 풀어 얻는다. 이 항목은 정규형으로 바꾸지 않고 아무 세 행에서 곱 (1 + αx)(1 + βy) 를 더해 같은 개수를 센다. (1)에서 행의 직교가 열의 직교를 준다는 단계는 정사각행렬의 한쪽 역이 양쪽 역이라는 것으로 채웠다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "4.1절 Hadamard matrices, p.78; 4.2절, Definition 4.2.2, p.79"
    checked: original
    note: "p.78 은 성분이 1 이나 −1 이고 HHᵀ = nI 인 것을 real Hadamard matrix 라 부른다. 이 항목의 정의와 같다. Definition 4.2.2 는 행과 열의 순서를 바꾸고 1의 거듭제곱근을 곱하는 것을 동치로 정하는데, 1 과 −1 만 곱하면 (2)의 바꾸기이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. [[matrix|행렬]]은 실수를 성분으로 하고, 곱은 [[matrix-product|행렬의 곱]], $H^T$는 [[transpose|전치행렬]], $I_n$은 단위행렬이다. 합은 실수의 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**아다마르 행렬.** $n \times n$ 행렬 $H$가 **위수 $n$인 아다마르 행렬**(Hadamard matrix of order $n$)인 것은 정확히 $H$의 모든 성분이 $1$이거나 $-1$이고
$$
HH^T = nI_n
$$
일 때이다. 이 "위수"는 행의 개수를 가리키고 군이나 원소의 위수와 다른 말이다.

**정규형.** 아다마르 행렬의 첫째 행과 첫째 열의 성분이 모두 $1$이면 그 행렬이 **정규형**(normalized)이라 한다.

다음이 성립한다.

1. (행과 열) $H$가 모든 성분이 $1$이거나 $-1$인 $n \times n$ 행렬이면 다음 네 조건은 서로 같다.
   - (가) $HH^T = nI_n$이다.
   - (나) $H^T H = nI_n$이다.
   - (다) $\{1, \dots, n\}$의 서로 다른 모든 $a$, $b$에서 $\sum_{k=1}^{n} h_{a,k} h_{b,k} = 0$이다.
   - (라) $\{1, \dots, n\}$의 서로 다른 모든 $a$, $b$에서 $\sum_{k=1}^{n} h_{k,a} h_{k,b} = 0$이다.

   따라서 $H$가 아다마르 행렬이면 $H^T$도 아다마르 행렬이다. 이때 $H$는 [[invertible-matrix|가역]]이고 $H^{-1} = \frac{1}{n} H^T$이며, $\frac{1}{\sqrt{n}} H$는 [[orthogonal-matrix|직교행렬]]이다.
2. (순서와 부호) $H$가 위수 $n$인 아다마르 행렬이고, $\sigma$와 $\tau$가 $\{1, \dots, n\}$에서 자신으로 가는 전단사이며, $\varepsilon_1, \dots, \varepsilon_n$과 $\delta_1, \dots, \delta_n$이 모두 $1$이거나 $-1$이라 하자. $(i, j)$ 성분이 $\varepsilon_i \delta_j h_{\sigma(i), \tau(j)}$인 $n \times n$ 행렬은 아다마르 행렬이다. 곧 행의 순서와 열의 순서를 바꾸고 몇 개의 행과 열에 $-1$을 곱해도 아다마르 행렬이다.
3. (정규형으로 바꾸기) $H$가 위수 $n$인 아다마르 행렬이면, $(i, j)$ 성분이 $h_{1,1} h_{i,1} h_{1,j} h_{i,j}$인 행렬은 정규형인 아다마르 행렬이다. 순서를 바꾸지 않고 $H$의 몇 개의 행과 열에 $-1$을 곱해 얻을 수 있는 정규형은 이것 하나뿐이다.
4. (두 행과 세 행의 부호) $H$가 위수 $n$인 아다마르 행렬이고 $a$, $b$, $c$가 $\{1, \dots, n\}$의 서로 다른 세 원소이며 $\alpha, \beta \in \{1, -1\}$이라 하자. $a$, $b$, $c$의 순서와 크기에는 조건이 없다.
   - (i) $h_{a,k} h_{b,k} = \alpha$인 $k$는 정확히 $\frac{n}{2}$개이다. 특히 $\alpha = 1$이면, 두 행의 성분이 같은 열은 $\frac{n}{2}$개이다. (i)에는 $c$를 쓰지 않으므로 $n = 2$일 때에도 성립한다.
   - (ii) $h_{a,k} h_{b,k} = \alpha$이고 $h_{a,k} h_{c,k} = \beta$인 $k$는 정확히 $\frac{n}{4}$개이다. 특히 $\alpha = \beta = 1$이면, 세 행의 성분이 모두 같은 열은 $\frac{n}{4}$개이다.

   $H^T$에 쓰면 행과 열을 바꾼 것도 성립한다.
5. (정규형의 행과 열) $H$가 정규형이고 $n \ge 2$라 하자. 첫째 행이 아닌 모든 행은 $1$과 $-1$을 $\frac{n}{2}$개씩 갖는다. $n \ge 3$이고 $b$, $c$가 $2$ 이상 $n$ 이하인 서로 다른 두 정수이면, $(1, 1)$, $(1, -1)$, $(-1, 1)$, $(-1, -1)$은 저마다 정확히 $\frac{n}{4}$개의 $k$에서 순서쌍 $(h_{b,k}, h_{c,k})$로 나온다. 열에 대해서도 같다.
6. (위수) 위수 $n$인 아다마르 행렬이 있으면 $n = 1$이거나 $n = 2$이거나 $4 \mid n$이다. 거꾸로 위수 $1$, $2$, $4$인 아다마르 행렬이 있고, 그 전체는 다음과 같다.
   - (i) $n = 1$이면 성분이 $1$인 것과 $-1$인 것 두 개이다. 정규형은 $I_1$ 하나이다.
   - (ii) $n = 2$이면, 모든 성분이 $1$이거나 $-1$인 $2 \times 2$ 행렬 $H$가 아다마르 행렬인 것은 정확히 네 성분의 곱이 $-1$일 때이다. 모두 여덟 개이고, 정규형은 다음 하나이다.
     $$
     \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}
     $$
   - (iii) $n = 4$이면
     $$
     \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & -1 & 1 & -1 \\ 1 & 1 & -1 & -1 \\ 1 & -1 & -1 & 1 \end{pmatrix}
     $$
     은 정규형인 아다마르 행렬이다. 위수 $4$인 정규형은 이 행렬의 둘째, 셋째, 넷째 행의 순서를 바꾸어 얻는 여섯 개가 전부이고, 위수 $4$인 모든 아다마르 행렬은 이 여섯 개 가운데 하나의 몇 개의 행과 열에 $-1$을 곱한 것이다.
:::

:::english
Let $n$ be a natural number. Matrices have real entries, products are matrix products, $H^T$ is the transpose and $I_n$ is the identity matrix. Sums are sums of real numbers over finite sets.

**Hadamard matrix.** An $n \times n$ matrix $H$ is a **Hadamard matrix of order $n$** if and only if every entry of $H$ is $1$ or $-1$ and
$$
HH^T = nI_n.
$$
Here "order" refers to the number of rows; it is a different notion from the order of a group or of an element.

**Normalized form.** A Hadamard matrix is called **normalized** if all entries in its first row and first column are $1$.

The following hold.

1. (Rows and columns) For an $n \times n$ matrix $H$ all of whose entries are $1$ or $-1$, the following four conditions are equivalent.
   - (a) $HH^T = nI_n$.
   - (b) $H^T H = nI_n$.
   - (c) $\sum_{k=1}^{n} h_{a,k} h_{b,k} = 0$ for all distinct $a$, $b$ in $\{1, \dots, n\}$.
   - (d) $\sum_{k=1}^{n} h_{k,a} h_{k,b} = 0$ for all distinct $a$, $b$ in $\{1, \dots, n\}$.

   Hence if $H$ is a Hadamard matrix, so is $H^T$. In that case $H$ is invertible with $H^{-1} = \frac{1}{n} H^T$, and $\frac{1}{\sqrt{n}} H$ is an orthogonal matrix.
2. (Order and signs) Let $H$ be a Hadamard matrix of order $n$, let $\sigma$ and $\tau$ be bijections from $\{1, \dots, n\}$ to itself, and let each of $\varepsilon_1, \dots, \varepsilon_n$ and $\delta_1, \dots, \delta_n$ be $1$ or $-1$. Then the $n \times n$ matrix whose $(i, j)$ entry is $\varepsilon_i \delta_j h_{\sigma(i), \tau(j)}$ is a Hadamard matrix. That is, permuting the rows, permuting the columns, and multiplying some rows and columns by $-1$ yields a Hadamard matrix.
3. (Normalizing) If $H$ is a Hadamard matrix of order $n$, then the matrix whose $(i, j)$ entry is $h_{1,1} h_{i,1} h_{1,j} h_{i,j}$ is a normalized Hadamard matrix. It is the only normalized matrix that can be obtained from $H$ by multiplying some rows and columns by $-1$ without changing their order.
4. (Signs in two and three rows) Let $H$ be a Hadamard matrix of order $n$, let $a$, $b$, $c$ be three distinct elements of $\{1, \dots, n\}$, and let $\alpha, \beta \in \{1, -1\}$. No condition is imposed on the order or size of $a$, $b$, $c$.
   - (i) There are exactly $\frac{n}{2}$ values of $k$ with $h_{a,k} h_{b,k} = \alpha$. In particular, taking $\alpha = 1$, the two rows agree in exactly $\frac{n}{2}$ columns. Since (i) does not involve $c$, it also holds for $n = 2$.
   - (ii) There are exactly $\frac{n}{4}$ values of $k$ with $h_{a,k} h_{b,k} = \alpha$ and $h_{a,k} h_{c,k} = \beta$. In particular, taking $\alpha = \beta = 1$, the three rows all agree in exactly $\frac{n}{4}$ columns.

   Applying this to $H^T$ gives the same statements with rows and columns interchanged.
5. (Rows and columns of a normalized matrix) Let $H$ be normalized and $n \ge 2$. Every row other than the first contains exactly $\frac{n}{2}$ entries $1$ and $\frac{n}{2}$ entries $-1$. If $n \ge 3$ and $b$, $c$ are two distinct integers from $2$ to $n$, then each of $(1, 1)$, $(1, -1)$, $(-1, 1)$, $(-1, -1)$ occurs as the ordered pair $(h_{b,k}, h_{c,k})$ for exactly $\frac{n}{4}$ values of $k$. The same holds for columns.
6. (Orders) If a Hadamard matrix of order $n$ exists, then $n = 1$, $n = 2$, or $4 \mid n$. Conversely, Hadamard matrices of orders $1$, $2$ and $4$ exist, and all of them are as follows.
   - (i) For $n = 1$ there are two, with entry $1$ and with entry $-1$. The only normalized one is $I_1$.
   - (ii) For $n = 2$, a $2 \times 2$ matrix $H$ all of whose entries are $1$ or $-1$ is a Hadamard matrix if and only if the product of its four entries is $-1$. There are eight of them, and the only normalized one is
     $$
     \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}.
     $$
   - (iii) For $n = 4$,
     $$
     \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & -1 & 1 & -1 \\ 1 & 1 & -1 & -1 \\ 1 & -1 & -1 & 1 \end{pmatrix}
     $$
     is a normalized Hadamard matrix. The normalized ones of order $4$ are exactly the six matrices obtained from it by permuting its second, third and fourth rows, and every Hadamard matrix of order $4$ is obtained from one of these six by multiplying some rows and columns by $-1$.
:::

## 직관

$1$과 $-1$을 두 색이라 하고 길이가 $n$인 띠를 $n$장 칠한다고 합시다. 어느 두 장을 겹쳐도 색이 같은 칸과 다른 칸이 꼭 반반이 되게 칠한 것이 아다마르 행렬입니다. 띠 한 장이 행 하나이고, 두 행의 성분끼리 곱해 더한 것은 색이 같은 칸의 수에서 다른 칸의 수를 뺀 것이므로, 이것이 $0$이라는 말이 반반이라는 말입니다.

조건은 행에 대해서만 말했는데 (1)은 열끼리도 반반이라고 합니다. 셈만으로는 잘 보이지 않는 사실이고, 정사각행렬에서는 한쪽 역이 저절로 양쪽 역이 된다는 선형대수가 이것을 줍니다.

(6)은 세 장을 겹쳐 보면 나옵니다. 첫째 띠와 견주어 둘째 띠가 같은지 다른지, 셋째 띠가 같은지 다른지로 칸은 네 무리로 나뉘고, 어느 두 장도 반반이라는 조건은 네 무리의 크기를 모두 같게 만듭니다. 그래서 띠가 세 장 이상이면 칸의 수가 $4$의 배수입니다. 띠가 한 장이나 두 장뿐인 $n = 1$, $n = 2$에서는 세 장을 겹칠 수 없으므로 이 논증이 적용되지 않습니다.

양자 계산에서 쓰는 [[pauli-and-hadamard-operators|아다마르 작용소]] $\mathsf{H}$의 행렬은 위수 $2$인 정규형에 $\frac{1}{\sqrt{2}}$을 곱한 것입니다. 이 단원의 $H$는 $1$과 $-1$만 성분으로 갖고, $\frac{1}{\sqrt{n}}$을 곱한 것은 직교행렬이라고 따로 부릅니다.

## 증명

:::idea
$HH^T$의 $(a, b)$ 성분은 $a$행과 $b$행을 성분끼리 곱해 더한 것이다. 세 행에 대해서는 $x_k = h_{a,k}h_{b,k}$, $y_k = h_{a,k}h_{c,k}$로 두고 $(1 + \alpha x_k)(1 + \beta y_k)$를 더한다.
:::

:::hint
(1)에서 $HH^T = nI_n$은 $H$의 오른쪽 역이 무엇이라는 말입니까? 정사각행렬의 오른쪽 역은 왼쪽 역이기도 합니까?
:::

:::hint
(4)에서 $x_k y_k = h_{a,k}^2\, h_{b,k} h_{c,k} = h_{b,k}h_{c,k}$입니다. $\sum x_k$, $\sum y_k$, $\sum x_k y_k$는 각각 얼마입니까?
:::

:::proof
$1$이나 $-1$인 수의 제곱은 $1$이다. 행렬의 곱에 나오는 실수의 열의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)에 의해 $\{1, \dots, n\}$ 위의 합과 같다. 행렬의 곱의 (2)와 전치행렬의 정의에 의해 $(HH^T)_{a,b} = \sum_{k=1}^{n} h_{a,k}h_{b,k}$이고 $(H^TH)_{a,b} = \sum_{k=1}^{n} h_{k,a}h_{k,b}$이다.

**(1).** $H$의 성분이 모두 $1$이거나 $-1$이므로 $HH^T$와 $H^TH$의 대각성분은 언제나 $n$이다. 따라서 (가)와 (다)가 같고, (나)와 (라)가 같다. (가)가 성립하면 [[matrix-product-properties|행렬 곱의 성질]]의 (3)에 의해 $H\bigl(\frac{1}{n}H^T\bigr) = I_n$이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $H$는 가역이고 $H^{-1} = \frac{1}{n}H^T$이며 $\bigl(\frac{1}{n}H^T\bigr)H = I_n$이다. 곧 (나)가 성립한다. (나)가 성립하면 $\bigl(\frac{1}{n}H^T\bigr)H = I_n$이므로 같은 항목의 (1)에 의해 $H\bigl(\frac{1}{n}H^T\bigr) = I_n$이고 (가)가 성립한다.

$H$가 아다마르 행렬이면 $H^T$의 성분도 모두 $1$이거나 $-1$이고, $(H^T)^T = H$([[transpose|전치행렬]]의 (1))이므로 (나)에 의해 $H^T(H^T)^T = nI_n$이다. 곧 $H^T$는 아다마르 행렬이다. 또 $Q = \frac{1}{\sqrt{n}}H$이면 $Q^TQ = \frac{1}{n}H^TH = I_n$이므로 $Q$는 직교행렬이다($\sqrt{n}$은 [[square-root-exists|제곱근의 존재]]의 것이다).

**(2).** 새 행렬을 $K$라 하자. 성분은 모두 $1$이거나 $-1$이다. $a \ne b$이면 $\sigma(a) \ne \sigma(b)$이고, $\delta_k^2 = 1$과 전단사 $\tau$로 옮기기([[sum-over-a-finite-set|유한집합 위의 합]]의 (3)), (1)의 (다)에 의해
$$
\begin{aligned}
&\sum_{k=1}^{n} \varepsilon_a \delta_k h_{\sigma(a), \tau(k)}\, \varepsilon_b \delta_k h_{\sigma(b), \tau(k)} \\
&\quad = \varepsilon_a \varepsilon_b \sum_{k=1}^{n} h_{\sigma(a), k}\, h_{\sigma(b), k} = 0
\end{aligned}
$$
이다. (1)에 의해 $K$는 아다마르 행렬이다.

**(3).** $\varepsilon_i = h_{1,1}h_{i,1}$, $\delta_j = h_{1,j}$이고 $\sigma$, $\tau$가 항등함수인 (2)의 행렬이므로 아다마르 행렬이다. $i = 1$이면 성분은 $h_{1,1}^2 h_{1,j}^2 = 1$이고, $j = 1$이면 $h_{1,1}^2 h_{i,1}^2 = 1$이므로 정규형이다. 유일성을 보이자. $(i, j)$ 성분이 $\varepsilon_i\delta_j h_{i,j}$인 행렬이 정규형이라 하자($\varepsilon_i, \delta_j \in \{1, -1\}$). 첫째 행과 첫째 열의 조건에서 $\varepsilon_1\delta_j = h_{1,j}$, $\varepsilon_i\delta_1 = h_{i,1}$이고 특히 $\varepsilon_1\delta_1 = h_{1,1}$이다. 그러므로 $\varepsilon_i\delta_j = (\varepsilon_1\delta_1)(\varepsilon_i\delta_1)(\varepsilon_1\delta_j) = h_{1,1}h_{i,1}h_{1,j}$이다.

**(4).** $x_k = h_{a,k}h_{b,k}$, $y_k = h_{a,k}h_{c,k}$로 두면 이들은 $1$이나 $-1$이고, (1)의 (다)에 의해 $\sum_k x_k = 0$, $\sum_k y_k = 0$이다. 또 $x_ky_k = h_{a,k}^2h_{b,k}h_{c,k} = h_{b,k}h_{c,k}$이고 $b \ne c$이므로 $\sum_k x_ky_k = 0$이다.

(i) $1 + \alpha x_k$는 $x_k = \alpha$이면 $2$, 아니면 $0$이다. $x_k = \alpha$인 $k$의 개수를 $N$이라 하면 유한집합 위의 합의 (4)와 (5)에 의해 $2N = \sum_k (1 + \alpha x_k) = n$이다.

(ii) $(1 + \alpha x_k)(1 + \beta y_k)$는 $x_k = \alpha$이고 $y_k = \beta$이면 $4$, 아니면 $0$이다. 그런 $k$의 개수를 $N$이라 하면
$$
\begin{aligned}
4N &= \sum_{k=1}^{n} (1 + \alpha x_k)(1 + \beta y_k) \\
&= n + \alpha \sum_{k=1}^{n} x_k + \beta \sum_{k=1}^{n} y_k \\
&\quad + \alpha\beta \sum_{k=1}^{n} x_k y_k = n
\end{aligned}
$$
이다. 특별한 경우의 문장은 $h_{a,k}h_{b,k} = 1$인 것이 정확히 $h_{a,k} = h_{b,k}$일 때라는 것에서 나온다. $H^T$는 (1)에 의해 아다마르 행렬이다.

**(5).** 첫째 행의 성분이 모두 $1$이므로 (4)에서 $a = 1$로 두면 $x_k = h_{b,k}$, $y_k = h_{c,k}$이다. 첫 문장은 (4)의 (i), 둘째 문장은 (4)의 (ii)이다. $H^T$도 정규형이므로 열에 대해서도 같다.

**(6).** $n \ne 1$이고 $n \ne 2$이면 $n \ge 3$이므로([[well-ordering-principle]]의 (Z5)와 [[prime-number]]의 (Z1)) (4)를 $a = 1$, $b = 2$, $c = 3$에 쓸 수 있다. (4)의 (ii)의 증명에서 자연수 또는 $0$인 $N$에 대하여 $4N = n$이므로 $4 \mid n$이다.

(i) $1 \times 1$ 행렬에서는 (1)의 (다)가 요구하는 것이 없으므로 성분이 $1$이거나 $-1$인 것이 모두 아다마르 행렬이다. 정규형은 성분이 $1$인 $I_1$이다.

(ii) (1)의 (다)는 $h_{1,1}h_{2,1} + h_{1,2}h_{2,2} = 0$이다. $1$이나 $-1$인 두 수 $x$, $y$에서 $x + y = 0$인 것은 정확히 $xy = -1$일 때이므로, 이 조건은 네 성분의 곱이 $-1$이라는 것이다. 세 성분을 아무렇게나 정하면 넷째 성분이 하나로 정해지므로 모두 $2^3 = 8$개이다. 정규형이면 세 성분이 $1$이므로 넷째는 $-1$이다.

(iii) 적은 행렬을 $T$라 하자. $T$의 첫째 행과 첫째 열의 성분은 모두 $1$이다. 둘째, 셋째, 넷째 행은 $1$과 $-1$을 두 개씩 가지므로 첫째 행과의 곱의 합이 $0$이다. 둘째 행과 셋째 행을 성분끼리 곱하면 넷째 행이고, 둘째와 넷째를 곱하면 셋째, 셋째와 넷째를 곱하면 둘째 행이므로 이 합들도 $0$이다. 따라서 (1)에 의해 $T$는 정규형인 아다마르 행렬이다.

거꾸로 $H$가 위수 $4$인 정규형이라 하자. (5)에 의해 둘째, 셋째, 넷째 행은 저마다 $1$을 두 개 갖고, 그 하나는 첫째 자리에 있다. 다른 하나의 자리는 $2$, $3$, $4$ 가운데 하나이고 이것이 행을 정한다. 자리가 $3$, $2$, $4$인 것이 차례로 $T$의 둘째, 셋째, 넷째 행이다. $H$의 서로 다른 두 행은 같을 수 없다(같으면 곱의 합이 $4$이다). 그러므로 $H$의 둘째, 셋째, 넷째 행은 $T$의 세 행을 겹치지 않게 늘어놓은 것이고, 그 방법은 여섯 가지이다. 여섯 개가 모두 정규형인 아다마르 행렬이라는 것은 (2)에서 나온다. 마지막 문장은 (3)에서 나온다. (3)의 정규형에 같은 행과 열의 부호를 다시 바꾸면 처음의 행렬이 되기 때문이다.
:::

## 예시와 반례

:::example[대각성분만 다른 위수 4]
대각성분이 $-1$이고 나머지가 $1$인 $4 \times 4$ 행렬
$$
K = \begin{pmatrix} -1 & 1 & 1 & 1 \\ 1 & -1 & 1 & 1 \\ 1 & 1 & -1 & 1 \\ 1 & 1 & 1 & -1 \end{pmatrix}
$$
를 봅니다. 서로 다른 두 행의 성분끼리의 곱은 두 자리에서 $-1$, 두 자리에서 $1$이므로 $K$는 아다마르 행렬입니다. (3)의 식을 쓰면 $k_{1,1} = -1$이고 첫째 행과 첫째 열의 나머지 성분은 $1$이므로, $i, j \ge 2$에서 새 성분은 $-k_{i,j}$입니다. 정규형은
$$
\begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & -1 & -1 \\ 1 & -1 & 1 & -1 \\ 1 & -1 & -1 & 1 \end{pmatrix}
$$
이고, 이것은 (6)의 (iii)의 행렬에서 둘째 행과 셋째 행을 맞바꾼 것입니다.
:::

:::counterexample[크기를 바꾸어 같은 모양으로 만들면]
대각성분만 $-1$인 $n \times n$ 행렬에서 서로 다른 두 행의 곱의 합은 $n - 4$입니다($n \ge 2$). 그래서 $n = 4$에서만 $0$이고, $n = 8$처럼 $4$의 배수인 다른 $n$에서도 이 모양은 아다마르 행렬이 아닙니다. $4 \mid n$은 위수의 필요조건일 뿐, 어떤 행렬이 아다마르 행렬인지를 말해 주지 않습니다.
:::

:::counterexample[성분의 조건을 빼면]
$2I_4$는 $(2I_4)(2I_4)^T = 4I_4$를 만족하지만 성분이 $2$와 $0$이므로 아다마르 행렬이 아닙니다. 위수의 조건 (6)도 성분이 $1$이나 $-1$이라는 데에 기댑니다. $\sqrt{3}\,I_3$은 $AA^T = 3I_3$을 만족하지만 $3$은 $1$도 $2$도 $4$의 배수도 아닙니다.
:::

:::counterexample[크기가 6인 행렬의 두 행까지는]
$n = 6$일 때 $(1, 1, 1, 1, 1, 1)$과 $(1, 1, 1, -1, -1, -1)$은 직교합니다. 여기에 셋째 행 $(z_1, \dots, z_6)$을 직교하게 더하려면 $z_1 + \dots + z_6 = 0$이고 $z_1 + z_2 + z_3 = z_4 + z_5 + z_6$이어야 하므로 $z_1 + z_2 + z_3 = 0$입니다. $1$이나 $-1$인 세 수의 합은 홀수이므로 그런 행은 없습니다. 두 행만 보아서는 드러나지 않는 장애가 셋째 행에서 나타납니다.
:::

## 역사와 맥락

위수가 $4$의 배수라는 조건이 충분하기도 한지, 곧 $4$의 배수마다 그 위수의 아다마르 행렬이 있는지에 대하여 Potapov 의 강의록은 그렇다는 것이 유명한 추측이라고 적습니다. 이 항목은 이 추측을 쓰지 않습니다.

## 확인 질문

:::check[위수 $12$인 아다마르 행렬에서 두 행의 성분이 같은 열은 몇 개이고, 그 가운데 셋째로 잡은 다른 행의 성분까지 같은 열은 몇 개인가?]
(4)의 (i)에 의해 두 행의 성분이 같은 열은 $\frac{12}{2} = 6$개입니다. (4)의 (ii)에 의해 세 행의 성분이 모두 같은 열은 $\frac{12}{4} = 3$개입니다. 어느 세 행을 어떤 순서로 잡아도 같습니다.
:::

:::check[위수가 $n \ge 2$인 정규형 아다마르 행렬의 모든 성분의 합은 얼마인가?]
첫째 행의 합은 $n$이고, (5)에 의해 나머지 행은 $1$과 $-1$을 같은 개수만큼 가지므로 합이 $0$입니다. 따라서 모두 더하면 $n$입니다. 정규형이 아니면 달라질 수 있습니다. 예시 '대각성분만 다른 위수 4'의 $K$에서는 행마다 합이 $2$이므로 모두 더하면 $8$입니다.
:::
