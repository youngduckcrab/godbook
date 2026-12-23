---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[S₉ 의 지표 $\chi^{(4, 3, 2)}$의 두 값]
$\lambda = (4, 3, 2)$라 하자. [[murnaghan-nakayama-rule|무르나간–나카야마 규칙]]을 $N = 3$으로 써서, 순환형의 분할이 각각 $(3, 3, 3)$과 $(5, 2, 2)$인 $S_9$의 치환에서 $\chi^\lambda$의 값을 구하라.
:::

:::solution
$N = 3$이면 번호 집합은 $M = \{6, 4, 2\}$이다. 규칙의 (5)에 의해 치환을 켤레인 것으로 바꾸어, 떼려는 궤도가 마지막 수들로 이루어졌다고 해도 된다.

순환형의 분할이 $(3, 3, 3)$일 때는 $r = 3$으로 둔다. $6$은 $3$으로 줄며 $4$를 뛰어넘고, $4$는 $1$로 줄며 $2$를 뛰어넘는다. $2 < 3$이므로 $2$는 줄일 수 없다. 새 집합 $\{4, 3, 2\}$와 $\{6, 2, 1\}$은 $(2, 2, 2)$와 $(4, 1, 1)$의 것이고 부호는 모두 $-$이다. 남은 치환 $\pi$의 순환형의 분할은 $(3, 3)$이므로, [[character-table-of-s6|S₆ 의 지표표]]의 (3)의 $\mathcal{E}_4$ 열에서
$$
\begin{aligned}
&-\chi^{(2, 2, 2)}(\pi) - \chi^{(4, 1, 1)}(\pi) \\
&\quad = -2 - 1 = -3
\end{aligned}
$$
이다.

순환형의 분할이 $(5, 2, 2)$일 때는 $r = 5$로 둔다. $6$만 $1$로 줄일 수 있고 $4$와 $2$를 뛰어넘으므로 부호는 $+$이다. 새 집합 $\{4, 2, 1\}$은 $(2, 1, 1)$의 것이고 $\pi$의 순환형의 분할은 $(2, 2)$이다. $(2, 1, 1)$의 켤레는 $(3, 1)$이고 $\pi$는 짝치환이므로 [[sign-twist-of-specht-representation|부호를 곱한 슈페히트 표현과 켤레 분할]]의 (1)에 의해 $\chi^{(2, 1, 1)}(\pi) = \chi^{(3, 1)}(\pi)$이다. [[specht-representation-examples|슈페히트 표현의 예]]의 (3)에 의해 이 값은 고정점의 개수 $0$에서 $1$을 뺀 $-1$이다. 구하는 값은 $-1$이다.
:::

:::exercise[𝗉₂𝗉₃ 을 교대다항식에 곱해 지표표의 한 열 얻기]
$N = 3$이고 $M = \{0, 1, 2\}$라 하자.

1. [[power-sum-times-alternant|멱합과 교대다항식의 곱]]의 (1)을 두 번 써서 $\mathsf{p}_2\,\mathsf{p}_3\,\mathbf{a}_M$을 교대다항식의 합으로 나타내어라.
2. $\sigma \in S_5$의 순환형의 분할이 $(3, 2)$일 때, $\ell(\lambda) \le 3$인 $5$의 분할 $\lambda$의 $\chi^\lambda(\sigma)$를 1에서 모두 읽어라. 나머지 두 분할에서의 값도 구하라.
:::

:::solution
1. $r = 3$이면 $0$, $1$, $2$를 $3$, $4$, $5$로 옮길 수 있고, 뛰어넘는 원소는 차례로 $2$개, $1$개, $0$개이다. 따라서
   $$
   \begin{aligned}
   \mathsf{p}_3\,\mathbf{a}_M &= \mathbf{a}_{\{1, 2, 3\}} - \mathbf{a}_{\{0, 2, 4\}} \\
   &\quad + \mathbf{a}_{\{0, 1, 5\}}
   \end{aligned}
   $$
   이다. 여기에 $r = 2$로 다시 곱한다.
   - $\{1, 2, 3\}$에서 $1$은 옮길 수 없다. $2$를 $4$로 옮기면 $3$을 뛰어넘고, $3$은 뛰어넘는 것 없이 $5$로 간다. 결과는 $-\mathbf{a}_{\{1, 3, 4\}} + \mathbf{a}_{\{1, 2, 5\}}$이다.
   - $\{0, 2, 4\}$에서는 $4$만 $6$으로 옮길 수 있다. 결과는 $\mathbf{a}_{\{0, 2, 6\}}$이다.
   - $\{0, 1, 5\}$에서 $0$은 $1$을 뛰어넘어 $2$로 가고, $1$은 $3$으로, $5$는 $7$로 간다. 결과는 $-\mathbf{a}_{\{1, 2, 5\}} + \mathbf{a}_{\{0, 3, 5\}} + \mathbf{a}_{\{0, 1, 7\}}$이다.

   모으면 $\mathbf{a}_{\{1, 2, 5\}}$가 지워지고
   $$
   \begin{aligned}
   \mathsf{p}_2\,\mathsf{p}_3\,\mathbf{a}_M &= \mathbf{a}_{\{0, 1, 7\}} - \mathbf{a}_{\{0, 2, 6\}} \\
   &\quad + \mathbf{a}_{\{0, 3, 5\}} - \mathbf{a}_{\{1, 3, 4\}}
   \end{aligned}
   $$
   이다.

2. $\sigma$의 궤도는 원소가 $3$개인 것과 $2$개인 것이므로 $\mathsf{p}_\sigma = \mathsf{p}_2\,\mathsf{p}_3$이다([[power-sums-and-permutation-characters|멱합과 순열 표현의 지표]]). [[frobenius-character-formula|프로베니우스 지표 공식]]의 (1)에 의해 $\mathsf{p}_\sigma\,\mathbf{a}_M$은 $\lambda$의 번호 집합 $\{\lambda_1 + 2, \lambda_2 + 1, \lambda_3\}$의 교대다항식에 $\chi^\lambda(\sigma)$를 곱해 더한 것이고, 이 계수는 하나로 정해진다([[alternant-polynomials|교대다항식]]의 (2)의 (iii)). 네 집합은 차례로 $(5)$, $(4, 1)$, $(3, 2)$, $(2, 2, 1)$의 것이고 $(3, 1, 1)$의 것은 $\{1, 2, 5\}$이다. 따라서
   $$
   \begin{gathered}
   \chi^{(5)}(\sigma) = 1, \quad \chi^{(4, 1)}(\sigma) = -1, \\
   \chi^{(3, 2)}(\sigma) = 1, \quad \chi^{(3, 1, 1)}(\sigma) = 0, \\
   \chi^{(2, 2, 1)}(\sigma) = -1
   \end{gathered}
   $$
   이다. 남은 분할은 $(2, 1^3)$과 $(1^5)$이고, 켤레가 각각 $(4, 1)$과 $(5)$이다. $\operatorname{sgn} \sigma = 1 \cdot (-1) = -1$이므로([[sign-of-a-permutation|치환의 부호]]의 (1), (4)) [[sign-twist-of-specht-representation|부호를 곱한 슈페히트 표현과 켤레 분할]]의 (1)에 의해 $\chi^{(2, 1^3)}(\sigma) = 1$, $\chi^{(1^5)}(\sigma) = -1$이다. [[character-table-of-s5-by-partitions|분할로 적은 S₅ 의 지표표]]의 (2)의 $(3, 2)$ 열과 같다.
:::

:::exercise[원소가 둘인 궤도가 있으면 늘 0 인 기약 지표]
$n \ge 2$이고 $\lambda$는 $n$의 분할이다. 자연수 $k$에 대하여 $\delta_k = (k, k - 1, \dots, 2, 1)$이라 하자.

1. $\lambda = \delta_k$이면, 원소의 개수가 짝수인 궤도를 갖는 모든 $\sigma \in S_n$에서 $\chi^\lambda(\sigma) = 0$임을 보여라.
2. 어떤 $k$에서도 $\lambda \ne \delta_k$이면 $\lambda$에 훅 길이가 $2$인 칸이 있음을 보여라.
3. 원소가 $2$개인 궤도를 갖는 모든 $\sigma \in S_n$에서 $\chi^\lambda(\sigma) = 0$이면 $\lambda = \delta_k$인 $k$가 있음을 보여라.
:::

:::solution
1. $\delta_k$의 $i$번째 항은 $k + 1 - i$이고($1 \le i \le k$) $\delta_k$는 자기켤레이다. 따라서 칸 $(i, j)$의 훅 길이([[hook-lengths-in-a-row|한 행의 훅 길이]])는
   $$
   \begin{aligned}
   &(k + 1 - i - j) \\
   &\quad + (k + 1 - j - i) + 1
   \end{aligned}
   $$
   이고, 앞의 두 항이 같으므로 홀수이다. $\sigma$의 한 궤도의 원소가 $r$개이고 $r$이 짝수라 하자. [[murnaghan-nakayama-rule|무르나간–나카야마 규칙]]의 (5)에 의해 그 궤도가 $\{n - r + 1, \dots, n\}$이라고 해도 된다. 훅 길이가 $r$인 칸이 없으므로 [[rim-hooks|테두리 띠]]의 (6)에 의해 값은 $0$이다.

2. $\lambda_i - \lambda_{i+1} \ge 2$인 $1 \le i \le \ell(\lambda)$가 있으면 $j = \lambda_i - 1$로 둔다. $j > \lambda_{i+1}$이므로 $\lambda'_j = i$이고 $\operatorname{h}_\lambda(i, j) = 1 + 0 + 1 = 2$이다. 양수인 항 가운데 같은 것이 있으면, $\lambda_i = \lambda_{i+1}$이고 $\lambda_{i+1} > \lambda_{i+2}$인 $i$를 잡고(같은 항들 가운데 마지막 둘) $j = \lambda_i$로 둔다. $\lambda'_j = i + 1$이므로 $\operatorname{h}_\lambda(i, j) = 0 + 1 + 1 = 2$이다.

   둘 다 아니면 $1 \le i \le \ell(\lambda)$인 모든 $i$에서 $\lambda_i - \lambda_{i+1} \le 1$이고 $1 \le i < \ell(\lambda)$이면 $\lambda_i > \lambda_{i+1}$이다. $\lambda_{\ell(\lambda) + 1} = 0$에서 시작하면 $\lambda$의 항은 아래에서부터 $1, 2, 3, \dots$이고 $\lambda = \delta_{\ell(\lambda)}$이다.

3. 대우를 보인다. 어떤 $k$에서도 $\lambda \ne \delta_k$라 하자. 2에 의해 훅 길이가 $2$인 칸이 있다. $n = 2$이면 $\lambda$는 $(2)$나 $(1^2)$이고, $(1\ 2)$에서의 값은 $1$이나 $-1$이다.

   $n \ge 3$이라 하자. $\pi \in S_{n-2}$에 대하여 $n - 1$과 $n$을 맞바꾸고 $\{1, \dots, n - 2\}$에서는 $\pi$와 같은 치환을 $\sigma_\pi$라 하자. 테두리 띠의 (6)을 $r = 2$로 쓰면
   $$
   \chi^\lambda(\sigma_\pi) = \sum_{c \in H_2} \varepsilon_c\, \chi^{\nu(c)}(\pi)
   $$
   이다. $H_2$는 훅 길이가 $2$인 칸 전체, $\varepsilon_c$는 $1$이나 $-1$, $\nu(c)$는 $c$가 정하는 띠를 뗀 $n - 2$의 분할이다. 테두리 띠의 (5)에 의해 서로 다른 칸의 띠는 서로 다르므로 $\nu(c)$들도 서로 다르다. [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (5)에 의해 $\chi^{\nu(c)}$들은 $\operatorname{Irr}(S_{n-2})$의 서로 다른 원소이고, [[irreducible-characters|기약 지표 전체]]의 (3)에 의해 일차독립이다. $H_2 \ne \emptyset$이고 계수는 $0$이 아니므로 오른쪽이 모든 $\pi$에서 $0$일 수는 없다. 곧 $\chi^\lambda(\sigma_\pi) \ne 0$인 $\pi$가 있고, $\sigma_\pi$는 원소가 $2$개인 궤도 $\{n - 1, n\}$을 갖는다.
:::

:::exercise[S₆ 의 5차원 지표 둘의 곱]
[[character-table-of-s6|S₆ 의 지표표]]를 써서 다음 두 [[tensor-product-of-representations|표현의 텐서곱]]을 슈페히트 표현의 직합으로 나타내어라.

1. $S^{(3, 3)} \otimes S^{(5, 1)}$
2. $S^{(3, 3)} \otimes S^{(3, 3)}$
:::

:::solution
텐서곱의 지표는 지표의 곱이다(표현의 텐서곱의 (2)). 어떤 직합의 지표가 이 곱과 모든 켤레류에서 같으면 [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 텐서곱은 그 직합과 동형이다.

1. $\chi^{(3, 3)}\chi^{(5, 1)}$의 $\mathcal{E}_1, \dots, \mathcal{E}_6$에서의 값은 $25$, $1$, $-2$, $-2$, $1$, $0$이고 $\mathcal{E}_7, \dots, \mathcal{E}_{11}$에서의 값은 $3$, $3$, $0$, $-1$, $0$이다. $\chi^{(4, 2)}$와 $\chi^{(3, 2, 1)}$의 값을 더하면
   $$
   \begin{gathered}
   9 + 16,\ 1 + 0,\ 0 - 2, \\
   0 - 2,\ 1 + 0,\ -1 + 1, \\
   3 + 0,\ 3 + 0,\ 0 + 0, \\
   -1 + 0,\ 0 + 0
   \end{gathered}
   $$
   이고 모두 같다. 따라서 $S^{(3, 3)} \otimes S^{(5, 1)} \cong S^{(4, 2)} \oplus S^{(3, 2, 1)}$이다. 두 성분은 [[class-function|류함수와 그 내적]]의 내적으로 찾을 수 있다. 예를 들어 $\chi^{(3, 2, 1)}$과의 내적은
   $$
   \begin{aligned}
   &\tfrac{1}{720}(1 \cdot 25 \cdot 16 + 40 \cdot 4 \\
   &\quad + 40 \cdot 4) = 1
   \end{aligned}
   $$
   이다. $\chi^{(3, 2, 1)}$은 $\mathcal{E}_1$, $\mathcal{E}_3$, $\mathcal{E}_4$, $\mathcal{E}_6$ 밖에서 $0$이고 $\mathcal{E}_6$에서는 곱이 $0$이다.

2. $\bigl(\chi^{(3, 3)}\bigr)^2$의 값과, 네 지표 $\chi^{(6)}$, $\chi^{(4, 2)}$, $\chi^{(3, 1^3)}$, $\chi^{(2^3)}$의 값을 차례로 더한 것은 다음과 같다.
   $$
   \begin{array}{c|r|l}
   & \text{제곱} & \text{네 값의 합} \\ \hline
   \mathcal{E}_1 & 25 & 1 + 9 + 10 + 5 \\
   \mathcal{E}_2 & 1 & 1 + 1 - 2 + 1 \\
   \mathcal{E}_3 & 1 & 1 + 0 + 1 - 1 \\
   \mathcal{E}_4 & 4 & 1 + 0 + 1 + 2 \\
   \mathcal{E}_5 & 1 & 1 + 1 + 0 - 1 \\
   \mathcal{E}_6 & 0 & 1 - 1 + 0 + 0 \\
   \mathcal{E}_7 & 1 & 1 + 3 - 2 - 1 \\
   \mathcal{E}_8 & 9 & 1 + 3 + 2 + 3 \\
   \mathcal{E}_9 & 1 & 1 + 0 + 1 - 1 \\
   \mathcal{E}_{10} & 1 & 1 - 1 + 0 + 1 \\
   \mathcal{E}_{11} & 0 & 1 + 0 - 1 + 0
   \end{array}
   $$
   모두 같으므로
   $$
   \begin{aligned}
   &S^{(3, 3)} \otimes S^{(3, 3)} \\
   &\quad \cong S^{(6)} \oplus S^{(4, 2)} \\
   &\qquad \oplus S^{(3, 1^3)} \oplus S^{(2^3)}
   \end{aligned}
   $$
   이다.
:::

:::exercise[여섯 명을 세 명씩 두 조로 나누는 열 가지 방법]
$X$를, 원소가 $3$개인 $A \subseteq \{1, \dots, 6\}$에 대한 집합 $\{A, \{1, \dots, 6\} - A\}$ 전체의 집합이라 하자. $S_6$은 $\sigma \cdot \{A, B\} = \{\sigma(A), \sigma(B)\}$로 $X$에 작용한다. $S_6$의 켤레류 $\mathcal{E}_1, \dots, \mathcal{E}_{11}$은 [[character-table-of-s6|S₆ 의 지표표]]의 것이다.

1. $|X| = 10$이고, $\mathcal{E}_1, \dots, \mathcal{E}_{11}$의 원소의 $X$에서의 고정점의 개수가 차례로 $10$, $2$, $1$, $1$, $2$, $0$, $4$, $4$, $1$, $0$, $1$임을 보여라.
2. 이 작용의 순열 표현이 $S^{(6)} \oplus S^{(4, 2)}$와 동형임을 보여라.
3. 이 작용이 이중 추이적임을 보여라. 곧 서로 다른 두 조 나누기의 순서쌍은 $S_6$의 원소로 어느 것에서나 어느 것으로나 옮길 수 있다.
:::

:::solution
1. 원소가 $3$개인 부분집합은 $C(6, 3) = 20$개이고([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)) 여집합끼리 둘씩 짝지어지므로 $|X| = 10$이다.

   $\{A, B\}$가 $\sigma$의 고정점인 것은 $\sigma(A) = A$이거나 $\sigma(A) = B$일 때이다. 앞의 경우를 (가), 뒤의 경우를 (나)라 하자. 고정점 하나에 $A$가 둘씩 대응하므로, 각 경우의 고정점의 개수는 그런 $A$의 개수의 반이다. (가)는 $A$가 $\sigma$의 궤도의 합집합이라는 것이다. (나)이면 $\sigma(B) = A$이기도 하므로, 각 궤도를 따라가면 $A$의 원소와 $B$의 원소가 번갈아 나온다. 따라서 (나)인 $A$는 모든 궤도의 원소가 짝수 개일 때만 있고, 이때 궤도마다 $A$에 넣을 반을 고르는 방법이 둘이므로 궤도가 $c$개이면 $2^c$개이다. 그런 $A$의 원소는 $3$개가 된다.

   $m$을 (가)인 $A$의 개수, $m'$을 (나)인 $A$의 개수라 하면 다음과 같다. 마지막 열은 $m + m'$의 반이다.
   $$
   \begin{array}{c|l|rr|r}
   & \text{순환형} & m & m' & \text{반} \\ \hline
   \mathcal{E}_1 & (1^6) & 20 & 0 & 10 \\
   \mathcal{E}_2 & (2^2, 1^2) & 4 & 0 & 2 \\
   \mathcal{E}_3 & (3, 1^3) & 2 & 0 & 1 \\
   \mathcal{E}_4 & (3^2) & 2 & 0 & 1 \\
   \mathcal{E}_5 & (4, 2) & 0 & 4 & 2 \\
   \mathcal{E}_6 & (5, 1) & 0 & 0 & 0 \\
   \mathcal{E}_7 & (2, 1^4) & 8 & 0 & 4 \\
   \mathcal{E}_8 & (2^3) & 0 & 8 & 4 \\
   \mathcal{E}_9 & (3, 2, 1) & 2 & 0 & 1 \\
   \mathcal{E}_{10} & (4, 1^2) & 0 & 0 & 0 \\
   \mathcal{E}_{11} & (6) & 0 & 2 & 1
   \end{array}
   $$
   $m$은 크기의 합이 $3$인 궤도의 모임을 센 것이다. $\mathcal{E}_2$에서는 원소가 $2$개인 궤도와 고정점을 하나씩 골라 $2 \cdot 2 = 4$이고, $\mathcal{E}_7$에서는 원소가 $2$개인 궤도에 고정점 하나를 더하는 것이 $4$, 고정점 셋을 고르는 것이 $C(4, 3) = 4$이다. $\mathcal{E}_9$에서는 원소가 $3$개인 궤도 하나이거나 나머지 두 궤도의 합집합이다.

2. [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 순열 표현의 지표의 값은 고정점의 개수이다. S₆ 의 지표표의 (3)에서 $\chi^{(6)}$은 늘 $1$이고 $\chi^{(4, 2)}$의 값은 차례로 $9$, $1$, $0$, $0$, $1$, $-1$, $3$, $3$, $0$, $-1$, $0$이다. $1$을 더하면 1의 열한 수와 같다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 두 표현은 동형이다.

3. 원소가 $3$개인 두 부분집합은 치환으로 서로 옮길 수 있으므로 작용은 추이적이다. $\chi_{\rho_X} - u_{S_6} = \chi^{(4, 2)}$이고, [[orbit-counting-by-characters|순열 표현과 궤도의 개수]]의 (4)에 의해 이것은 합이 $0$인 함수의 부분표현 $(\mathbb{C}^X)_0$의 지표이다. 이것이 기약 지표이므로 [[irreducible-characters|기약 지표 전체]]의 (2)에 의해 $(\mathbb{C}^X)_0$은 기약 표현이고, [[doubly-transitive-actions|이중 추이적 작용과 기약 표현]]의 (4)에 의해 작용은 이중 추이적이다.
:::

:::exercise[A₉ 에서 갈라지는 켤레류와 갈라지는 표현]
$9$의 분할이 모두 $30$개라는 것은 써도 된다.

1. $A_9$에서 두 켤레류로 갈라지는 $S_9$의 켤레류를 모두 찾고, 갈라진 켤레류 하나하나의 원소의 개수를 구하라.
2. 자기켤레인 $9$의 분할을 모두 찾아라.
3. $A_9$의 기약 지표는 몇 개인가? 자기켤레인 분할에서 나오는 네 기약 지표의 차원은 얼마인가?
:::

:::solution
1. [[split-classes-and-self-conjugate-partitions|갈라지는 켤레류와 자기켤레 분할]]의 (1)에 의해 순환형의 분할의 항이 모두 홀수이고 서로 달라야 한다. 홀수의 합이 $9$이므로 항은 홀수 개이다. 항이 하나이면 $(9)$, 셋이면 서로 다른 홀수 셋의 합이 $9$이므로 $(5, 3, 1)$이고, 다섯 이상이면 합이 $1 + 3 + 5 + 7 + 9 = 25$ 이상이므로 없다.

   [[conjugacy-class-size-in-symmetric-group|대칭군의 켤레류의 크기와 중심화 부분군]]의 (2)에 의해 순환형의 분할이 $(9)$인 치환은 $9!/9 = 40320$개, $(5, 3, 1)$인 치환은 $9!/15 = 24192$개이다. 갈라진 두 켤레류는 원소의 개수가 같으므로([[conjugacy-classes-in-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군의 켤레류]]의 (4)) 각각 $20160$개와 $12096$개이다.

2. 갈라지는 켤레류와 자기켤레 분할의 (3)에 의해 자기켤레 분할은 1의 두 분할과 하나씩 짝지어진다. $(9)$이면 $d = 1$, $a_1 = 4$이므로 첫 행과 첫 열의 칸 $9$개로 된 $(5, 1^4)$이다. $(5, 3, 1)$이면 $d = 3$, $a_1 = 2$, $a_2 = 1$, $a_3 = 0$이고, $m = \min(a, b) \le 3$이면서 $\max(a, b) \le m + a_m = 3$인 칸 전체이므로 $(3, 3, 3)$이다.

3. $p = 30$, $s = 2$이므로 [[specht-representations-restricted-to-alternating-group|슈페히트 표현의 교대군으로의 제한]]의 (5)에 의해 기약 지표는 $\frac{30 - 2}{2} + 4 = 18$개이다. $f^{(5, 1^4)} = C(8, 4) = 70$이고([[hook-length-formula-examples|두 행 분할, 훅 모양 분할과 카탈란 수]]의 (1)), $(3, 3, 3)$의 훅 길이는 행마다 $5, 4, 3$과 $4, 3, 2$와 $3, 2, 1$이므로 [[hook-length-formula|훅 길이 공식]]의 (1)에서
   $$
   \begin{aligned}
   f^{(3, 3, 3)} &= \frac{9!}{60 \cdot 24 \cdot 6} \\
   &= \frac{362880}{8640} = 42
   \end{aligned}
   $$
   이다. 슈페히트 표현의 교대군으로의 제한의 (2)의 (i)에 의해 네 지표의 차원은 $35$, $35$, $21$, $21$이다.
:::

:::exercise[대각선 훅 길이를 순환형으로 갖는 치환에서의 값]
$n \ge 2$이고 $\lambda$는 자기켤레인 $n$의 분할이다. $\operatorname{dh}(\lambda) = (h_1, \dots, h_d)$는 [[split-classes-and-self-conjugate-partitions|갈라지는 켤레류와 자기켤레 분할]]의 것이고, $\sigma \in S_n$의 순환형의 분할이 $\operatorname{dh}(\lambda)$라 하자.

1. 다음을 보여라.
   $$
   \chi^\lambda(\sigma) = (-1)^{(n - d)/2}
   $$
2. $\chi^\lambda|_{A_n} = \psi_1 + \psi_2$를 [[specht-representations-restricted-to-alternating-group|슈페히트 표현의 교대군으로의 제한]]의 (2)의 분해라 할 때, $\psi_1(\sigma) \ne \psi_2(\sigma)$임을 보여라.
:::

:::solution
1. 갈라지는 켤레류와 자기켤레 분할의 (2)에 의해 $h_i = 2(\lambda_i - i) + 1$이고, $n = h_1 + \cdots + h_d$이므로
   $$
   \frac{n - d}{2} = \sum_{i=1}^{d} \frac{h_i - 1}{2}
   $$
   이다. $d$에 대한 귀납으로, 자기켤레인 자연수 $n$의 모든 분할에서 등식을 보인다($n = 1$도 넣는다).

   $h_1 = \operatorname{h}_\lambda(1, 1) = \lambda_1 + \lambda'_1 - 1$이고, $(i, j) \ne (1, 1)$이면
   $$
   \begin{aligned}
   \operatorname{h}_\lambda(i, j) &= \lambda_i + \lambda'_j - i - j + 1 \\
   &\le \lambda_1 + \lambda'_1 - i - j + 1 \\
   &< h_1
   \end{aligned}
   $$
   이다. 곧 훅 길이가 $h_1$인 칸은 $(1, 1)$뿐이다. [[murnaghan-nakayama-rule|무르나간–나카야마 규칙]]의 (5)와 [[rim-hooks|테두리 띠]]의 (6)을 $r = h_1$로 쓰면, $\lambda'_1 = \lambda_1$이므로
   $$
   \begin{aligned}
   \chi^\lambda(\sigma) &= (-1)^{\lambda_1 - 1}\chi^{\nu}(\pi), \\
   \nu &= \lambda - R_\lambda(1, 1)
   \end{aligned}
   $$
   이고 $\lambda_1 - 1 = \frac{h_1 - 1}{2}$이다.

   $d = 1$이면 $h_1 = n$이고 $\chi^\nu(\pi)$는 $1$로 읽으므로 등식이 성립한다. $d \ge 2$라 하자. $\pi$의 순환형의 분할은 $(h_2, \dots, h_d)$이다. 테두리 띠의 (7)에 의해 $\nu' = \lambda' - R_{\lambda'}(1, 1) = \nu$이므로 $\nu$는 자기켤레이다. 테두리 띠의 (2)에 의해 $1 \le a < \ell(\lambda)$이면 $\nu_a = \lambda_{a+1} - 1$이고 그보다 큰 $a$에서는 $\nu_a = 0$이다. 따라서 $\nu_a \ge a$인 것은 정확히 $\lambda_{a+1} \ge a + 1$일 때, 곧 $1 \le a \le d - 1$일 때이고, 이때
   $$
   \begin{aligned}
   &\operatorname{h}_\nu(a, a) = 2(\nu_a - a) + 1 \\
   &\quad = 2(\lambda_{a+1} - a - 1) + 1 \\
   &\quad = h_{a+1}
   \end{aligned}
   $$
   이다. 곧 $\operatorname{dh}(\nu) = (h_2, \dots, h_d)$이고, 귀납 가정에 의해 $\chi^\nu(\pi)$는 $\frac{h_2 - 1}{2} + \cdots + \frac{h_d - 1}{2}$를 지수로 하는 $-1$의 거듭제곱이다. 앞의 식에 넣으면 된다.

2. $\sigma$의 순환형의 분할의 항은 모두 홀수이므로 $\sigma \in A_n$이다([[sign-of-a-permutation|치환의 부호]]의 (1), (4)). 1에 의해 $\psi_1(\sigma) + \psi_2(\sigma)$는 $1$이거나 $-1$이다. $\psi_1(\sigma) = \psi_2(\sigma)$이면 이 값은 $\frac{1}{2}$이거나 $-\frac{1}{2}$이다. 그런데 [[character-values-are-algebraic-integers|지표의 값은 대수적 정수]]의 (3)에 의해 지표의 값이 유리수이면 정수이므로 모순이다.
:::
