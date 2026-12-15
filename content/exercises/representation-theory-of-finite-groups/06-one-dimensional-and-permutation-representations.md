---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-15
---

:::exercise[ℤ₆ 의 실숫값 1차원 지표]
$G = \mathbb{Z}_6$이고, $0 \le k \le 5$인 정수 $k$마다 $\lambda_k$는 $\lambda_k([1]) = \omega_6^k$인 $\mathbb{Z}_6$의 1차원 지표이다.

1. $\lambda_k$의 값이 모두 실수인 복소수인 것은 정확히 $k = 0$이거나 $k = 3$일 때임을 보여라.
2. $\lambda_3$의 $[0], [1], \dots, [5]$에서의 값을 구하라.
:::

:::solution
[[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)에 의해 $\operatorname{Irr}(\mathbb{Z}_6) = \{\lambda_0, \dots, \lambda_5\}$이고, 같은 항목의 (3)의 (i)에서 $a = [1]$로 두면 모든 정수 $j$에서 $\lambda_k([j]) = \lambda_k([1])^j = \omega_6^{jk}$이다. [[roots-of-unity|1 의 n제곱근]]의 (2)에 의해 정수 $m$에서 $\omega_6^m = \exp(2\pi i m/6)$이고, 같은 항목의 (1)에 의해 $\omega_6^m = 1$인 것은 정확히 $6 \mid m$일 때이다.

1. *($\Leftarrow$)* $k = 0$이면 모든 값이 $1$이다. $k = 3$이면 $(\omega_6^3)^2 = \omega_6^6 = 1$이므로 $\omega_6^3 \in \mu_2 = \{1, -1\}$(1 의 n제곱근의 (5))이고, $6 \nmid 3$이므로 $\omega_6^3 \ne 1$, 곧 $\omega_6^3 = -1$이다. 그러면 $\lambda_3([j]) = (-1)^j$이므로 모든 값이 실수이다.

   *($\Rightarrow$)* $\lambda_k$의 값이 모두 실수라 하자. $z = \lambda_k([1])$은 [[linear-characters|1차원 지표]]의 (4)에 의해 $\mathbb{T}$의 원소, 곧 $|z| = 1$이다. $z = \iota(x)$인 실수 $x$를 잡으면 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|x| = 1$이고, [[absolute-value|절댓값]]의 (1)에 의해 $x = 1$이거나 $x = -1$이다. 어느 경우든 $z^2 = 1$이므로 $\omega_6^{2k} = 1$, 곧 $6 \mid 2k$이다. 그러면 $2k = 6t$인 정수 $t$가 있어 $k = 3t$이고, $0 \le k \le 5$에서 $k = 0$이거나 $k = 3$이다.

2. 1에서 $\lambda_3([j]) = (-1)^j$이므로 값은 차례로 $1, -1, 1, -1, 1, -1$이다.
:::

:::exercise[정사각형의 꼭짓점 위의 D₄]
$D_4$가 집합 $X = \mathbb{Z}_4$에 $\sigma \cdot x = \sigma(x)$로 작용한다고 하자($D_4 \subseteq S_{\mathbb{Z}_4}$).

1. $D_4$의 여덟 원소마다 $|X^\sigma|$를 구하라.
2. 이 작용의 궤도의 개수 $r$와 대각 작용의 궤도의 개수 $r_2$를 구하라.
3. 이 작용은 추이적이지만 이중 추이적이 아니고, $(\mathbb{C}^X)_0$은 기약 표현이 아니며, 서로 동형이 아닌 두 기약 표현의 부분표현으로 나뉨을 보여라.
:::

:::solution
[[group-action-examples|군의 작용의 예]]의 (2)에 의해 이것은 작용이고, [[stabilizer-and-fixed-points|안정자와 고정점]]의 (5)의 (ii)에 의해 $X^\sigma = \{x \in X : \sigma(x) = x\}$이다.

1. [[dihedral-group|이면체군]]의 (4)에 의해 $D_4$의 원소는 서로 다른 여덟 개 $r^k$, $r^k s$($0 \le k \le 3$)이고, (2)에 의해 정수 $c$에서 $r^k([c]) = [c + k]$, $(r^k s)([c]) = [k - c]$이다. (1)의 $\mathbb{Z}_n$의 계산을 쓴다.

   - $r^k([c]) = [c]$인 것은 정확히 $c + k \equiv c \pmod 4$, 곧 $4 \mid k$일 때이다. 따라서 $|X^{r^0}| = 4$이고 $k = 1, 2, 3$에서 $|X^{r^k}| = 0$이다.
   - $(r^k s)([c]) = [c]$인 것은 정확히 $4 \mid k - 2c$일 때이다. $k$가 홀수이면 $k - 2c$가 홀수이므로 이런 $c$가 없고, $|X^{rs}| = |X^{r^3 s}| = 0$이다. $k = 0$이면 $c = 0, 2$에서 성립하고 $c = 1, 3$에서 성립하지 않으므로 $X^s = \{[0], [2]\}$이다. $k = 2$이면 $4 \mid 2 - 2c$인 것은 $c = 1, 3$이므로 $X^{r^2 s} = \{[1], [3]\}$이다.

   곧 $|X^\sigma|$는 $e$에서 $4$, $s$와 $r^2 s$에서 $2$, 나머지 다섯 원소에서 $0$이다.

2. [[orbit-counting-by-characters|지표로 궤도 세기]]의 (2)에 의해 $8r = \sum_\sigma |X^\sigma| = 4 + 2 + 2 = 8$이므로 $r = 1$이다. [[doubly-transitive-actions|이중 추이적 작용]]의 (2)에 의해 $8r_2 = \sum_\sigma |X^\sigma|^2 = 16 + 4 + 4 = 24$이므로 $r_2 = 3$이다.

3. $X \ne \emptyset$이고 $r = 1$이므로 지표로 궤도 세기의 (3)에 의해 작용은 추이적이다. $X$에는 서로 다른 두 원소가 있고 $r_2 = 3 \ne 2$이므로 이중 추이적 작용의 (3)에 의해 이중 추이적이 아니다. 같은 항목의 (4)에 의해 $\langle \chi_{(\mathbb{C}^X)_0}, \chi_{(\mathbb{C}^X)_0} \rangle_{D_4} = \iota(r_2 - 1) = 2$이고 $(\mathbb{C}^X)_0$은 기약 표현이 아니다. 노름이 $2$이므로 [[irreducibility-criterion|기약 판정]]의 (4)에 의해 $(\mathbb{C}^X)_0$은 서로 동형이 아닌 두 기약 부분표현의 내부 직합이다.
:::

:::exercise[1차원 지표를 곱해도 그대로인 기약 지표]
$G$가 유한군이고 $\lambda$가 $G$의 1차원 지표이며 $\chi \in \operatorname{Irr}(G)$이고 $\lambda\chi = \chi$라 하자.

1. $\lambda(g) \ne 1$인 모든 $g \in G$에서 $\chi(g) = 0$임을 보여라.
2. $\lambda \ne u_G$이면 $d_\chi \ge 2$임을 보여라.
:::

:::solution
1. $\lambda\chi$는 [[linear-characters|1차원 지표]]의 점마다 곱이므로 모든 $g$에서 $\lambda(g)\chi(g) = \chi(g)$, 곧 $(\lambda(g) - 1)\chi(g) = 0$이다. $\lambda(g) \ne 1$이면 $\mathbb{C}$가 체이므로 $\chi(g) = 0$이다.

2. 대우를 보인다. $d_\chi = 1$이라 하자. 1차원 지표의 (3)에 의해 $\chi$는 $G$의 1차원 지표이고, 그 값은 $\mathbb{C}^{\times}$에 들어 $0$이 아니다. 그러면 1에 의해 $\lambda(g) \ne 1$인 $g$가 있을 수 없으므로 모든 $g$에서 $\lambda(g) = 1$, 곧 $\lambda = u_G$이다.
:::

:::exercise[원소의 개수가 홀수인 군의 1차원 지표]
$G$가 유한군이고 $|G|$가 홀수라 하자.

1. 값이 모두 실수인 복소수인 $G$의 1차원 지표는 $u_G$뿐임을 보여라.
2. $G$의 1차원 지표의 개수는 홀수임을 보여라.
3. $|G|$가 홀수라는 가정을 빼면 1이 성립하지 않는 예를 들어라.
:::

:::solution
1. $\lambda$가 값이 모두 실수인 1차원 지표이고 $g \in G$, $m = \operatorname{ord}(g)$라 하자. [[order-divides-group-order|위수는 군의 위수를 나눈다]]의 (1)에 의해 $m \mid |G|$이므로 $m$은 홀수이다. [[linear-characters|1차원 지표]]의 (4)에 의해 $\lambda(g) \in \mu_m$이고 $|\lambda(g)| = 1$이다. $\lambda(g) = \iota(x)$인 실수 $x$를 잡으면 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)와 [[absolute-value|절댓값]]의 (1)에 의해 $x = 1$이거나 $x = -1$이다. $x = -1$이면 $m$이 홀수이므로 $\lambda(g)^m = (-1)^m = -1 \ne 1$이 되어 $\lambda(g) \in \mu_m$에 어긋난다. 따라서 $\lambda(g) = 1$이고, $g$가 아무것이었으므로 $\lambda = u_G$이다.

2. $L$을 $G$의 1차원 지표 전체의 집합이라 하면 1차원 지표의 (3)에 의해 $L$은 유한집합이고 $u_G \in L$이다. 1차원 지표의 (5)에 의해 $\lambda \in L$이면 $\overline{\lambda} \in L$이고, 정의에 의해 $\overline{\overline{\lambda}} = \lambda$이다. $\overline{\lambda} = \lambda$인 것은 정확히 모든 $g$에서 $\lambda(g)$가 실수인 복소수일 때이므로, 1에 의해 정확히 $\lambda = u_G$일 때이다.

   $L' = L - \{u_G\}$로 두자. $\lambda \in L'$이면 $\overline{\lambda} \in L'$이고 $\overline{\lambda} \ne \lambda$이다. $L'$의 원소 $\lambda$마다 $P_\lambda = \{\lambda, \overline{\lambda}\}$는 원소가 $2$개이고, $\mu \in P_\lambda$이면 $P_\mu = P_\lambda$이다. 따라서 $\mathcal{P} = \{P_\lambda : \lambda \in L'\}$은 $L'$의 [[partition|분할]]이고 각 조각의 원소는 $2$개이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)을 $\lambda$를 $P_\lambda$로 보내는 함수 $L' \to \mathcal{P}$와 값이 늘 $1$인 함수에 쓰고 (4)의 (iv)를 쓰면 $|L'| = \sum_{P \in \mathcal{P}} |P| = 2|\mathcal{P}|$이다. 따라서 $|L| = |L'| + 1 = 2|\mathcal{P}| + 1$은 홀수이다.

3. $G = \mathbb{Z}_2$이면 $|G| = 2$이다. [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)에 의해 $\lambda_1([1]) = \omega_2$인 1차원 지표 $\lambda_1$이 있고, [[roots-of-unity|1 의 n제곱근]]의 (5)와 같은 항목의 (2)($\operatorname{ord}(\omega_2) = 2$)에 의해 $\omega_2 = -1$이다. 곧 $\lambda_1$의 값은 $1$, $-1$로 모두 실수이고 $\lambda_1 \ne u_{\mathbb{Z}_2}$이다. 이때 1차원 지표의 개수는 같은 항목의 (2)에 의해 $2$로 짝수이다.
:::

:::exercise[ℤ₄ 가 두 점 부분집합에 작용할 때]
$\mathbb{Z}_4$의 원소가 둘인 부분집합 여섯 개
$$
\begin{gathered}
\{[0], [1]\},\ \{[1], [2]\},\ \{[2], [3]\}, \\
\{[3], [0]\},\ \{[0], [2]\},\ \{[1], [3]\}
\end{gathered}
$$
의 집합을 $Y$라 하자.

1. $[k] \in \mathbb{Z}_4$와 $A \in \mathscr{P}(\mathbb{Z}_4)$에 $[k] \cdot A = \{a + [k] : a \in A\}$를 대응시키는 함수가 $\mathbb{Z}_4$의 $\mathscr{P}(\mathbb{Z}_4)$ 위의 작용이고, $Y$가 $\mathbb{Z}_4$-불변임을 보여라. 아래에서 $\mathbb{Z}_4$는 $Y$에 제한한 작용으로 작용한다.
2. 각 $[k]$에서 $|Y^{[k]}|$를 구하고, 궤도의 개수와 궤도를 모두 구하라.
3. 순열 표현 $(\mathbb{C}^Y, \rho_Y)$의 지표 $\chi_{\rho_Y}$를 기약 지표의 일차결합으로 나타내고, $\dim_{\mathbb{C}} (\mathbb{C}^Y)^{\mathbb{Z}_4}$를 구하라.
:::

:::solution
1. $t_k : \mathbb{Z}_4 \to \mathbb{Z}_4$를 $t_k(x) = x + [k]$로 두면 $[k] \cdot A = t_k(A)$([[image-and-preimage|상]])이다. [[number-groups|수로 이루어진 군]]의 (4)의 아벨군의 계산으로 $t_0$은 항등함수이고 $t_j \circ t_k = t_{j+k}$이므로 $[0] \cdot A = A$이고 $([j] + [k]) \cdot A = t_j(t_k(A)) = [j] \cdot ([k] \cdot A)$이다. 따라서 [[group-action|군의 작용]]의 작용의 조건 (i), (ii)가 성립한다. $Y$의 원소에 $[1]$을 더하면 적은 순서대로 앞의 넷은
   $$
   \begin{aligned}
   &\{[0],[1]\} \to \{[1],[2]\} \\
   &\quad \to \{[2],[3]\} \to \{[3],[0]\} \\
   &\quad \to \{[0],[1]\}
   \end{aligned}
   $$
   로 돌고, 뒤의 둘은 서로 바뀐다. $[k] \cdot A = t_1(\cdots t_1(A))$($k$번)이므로 $Y$는 $\mathbb{Z}_4$-불변이고, 군의 작용의 (5)에 의해 $Y$로 제한한 작용이 있다.

2. 1의 순환에서 $[1]$은 $Y$의 어떤 원소도 고정하지 않는다. $[2]$는 앞의 넷을 두 칸씩 옮기므로 그 넷은 고정하지 않고, 뒤의 둘은 두 번 바뀌어 고정한다. $[3]$은 앞의 넷을 세 칸 옮기고 뒤의 둘을 바꾸므로 고정점이 없다. 곧 $|Y^{[k]}|$는 $k = 0, 1, 2, 3$에서 차례로 $6, 0, 2, 0$이다. [[orbit-counting-by-characters|지표로 궤도 세기]]의 (2)에 의해 궤도의 개수 $r$는 $4r = 6 + 0 + 2 + 0 = 8$에서 $r = 2$이다. 1의 순환으로 두 궤도는
   $$
   \begin{gathered}
   \bigl\{\{[0],[1]\}, \{[1],[2]\}, \\
   \quad \{[2],[3]\}, \{[3],[0]\}\bigr\}, \\
   \{\{[0],[2]\}, \{[1],[3]\}\}
   \end{gathered}
   $$
   이다.

3. [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\chi_{\rho_Y}([k]) = \iota(|Y^{[k]}|)$이므로 그 값은 차례로 $6, 0, 2, 0$이다. [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)에 의해 $\operatorname{Irr}(\mathbb{Z}_4) = \{\lambda_0, \dots, \lambda_3\}$이고, [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (2)의 $\omega_4 = i$로 $\lambda_k([j]) = i^{jk}$이다. [[class-function|류함수와 그 내적]]의 내적의 정의로
   $$
   \begin{aligned}
   \langle \chi_{\rho_Y}, \lambda_k \rangle_{\mathbb{Z}_4} &= \tfrac{1}{4}\bigl(6 + 2\,\overline{\lambda_k([2])}\bigr) \\
   &= \tfrac{1}{4}\bigl(6 + 2(-1)^k\bigr)
   \end{aligned}
   $$
   이고, $k = 0, 1, 2, 3$에서 차례로 $2, 1, 2, 1$이다. [[irreducible-characters|기약 지표 전체]]의 (5)에 의해
   $$
   \chi_{\rho_Y} = 2\lambda_0 + \lambda_1 + 2\lambda_2 + \lambda_3
   $$
   이다($[0]$에서의 값 $2 + 1 + 2 + 1 = 6$이 맞는다). 지표로 궤도 세기의 (1)에 의해 $\dim_{\mathbb{C}} (\mathbb{C}^Y)^{\mathbb{Z}_4} = r = 2$이고, 이것은 $\lambda_0 = u_{\mathbb{Z}_4}$의 계수 $2$와 같다.
:::

:::exercise[값이 1 의 거듭제곱근인 함수가 1차원 지표가 아닌 예]
$f \in \mathbb{C}^{\mathbb{Z}_4}$를 $[0], [1], [2], [3]$에서의 값이 차례로 $1, i, 1, i$인 함수라 하자.

1. $f(e) = 1$이고, $f$는 류함수이며, 모든 $g \in \mathbb{Z}_4$에서 $f(g) \in \mu_{\operatorname{ord}(g)}$임을 보여라.
2. $f$는 $\mathbb{Z}_4$의 1차원 지표가 아니고, $\mathbb{Z}_4$의 어떤 표현의 지표도 아님을 보여라. 곧 [[linear-characters|1차원 지표]]의 (4)의 성질만으로는 1차원 지표가 되지 않는다.
:::

:::solution
1. 항등원은 $[0]$이고 $f([0]) = 1$이다. [[number-groups|수로 이루어진 군]]의 (4)에 의해 $\mathbb{Z}_4$는 아벨군이므로 모든 $g, h$에서 $hgh^{-1} = g$이고, 모든 함수는 류함수이다. [[order-of-an-element|원소의 위수]]의 정의로 $[0], [1], [2], [3]$의 위수는 차례로 $1, 4, 2, 4$이다($[1]$, $[3]$의 배수는 넷째에서 처음 $[0]$이 되고, $[2] + [2] = [0]$). $1 \in \mu_1$, $1 \in \mu_2$이고 $i^4 = 1$이므로 $i \in \mu_4$이다.

2. $f([1] + [1]) = f([2]) = 1$이지만 $f([1])f([1]) = i^2 = -1$이므로, 1차원 지표의 (1)에 의해 $f$는 1차원 지표가 아니다. $f = \chi_V$인 표현 $(V, \rho)$가 있다고 하자. [[character-of-a-representation|표현의 지표]]의 (1)에 의해 $\iota(\dim_{\mathbb{C}} V) = \chi_V([0]) = 1$이므로 $\dim_{\mathbb{C}} V = 1$이고, 1차원 지표의 (2)에 의해 $\chi_V$는 1차원 지표이다. 이것은 앞 문장에 어긋나므로 그런 표현은 없다.
:::
