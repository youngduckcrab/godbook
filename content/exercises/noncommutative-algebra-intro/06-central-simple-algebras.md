---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[같은 체로 확대해도 결과가 다른 경우]
$k = \{a + b\sqrt{2} : a, b \in \mathbb{Q}\}$는 $\mathbb{R}$의 부분체이다. $\eta_1 : k \to \mathbb{R}$은 포함 함수이고, $\eta_2 : k \to \mathbb{R}$은 $\eta_2(a + b\sqrt{2}) = a - b\sqrt{2}$인 함수이다. $k$-대수
$$
A = k[X]/(X^2 - \sqrt{2})k[X]
$$
를 생각한다.

1. $\eta_2$가 하나로 정해지는 함수이고 $1$을 $1$로 보내는 환 준동형임을 보여라.
2. $\eta_1$에 의한 [[base-change-of-an-algebra|스칼라 확대]] $A_{\mathbb{R}}$과 $\eta_2$에 의한 스칼라 확대 $A_{\mathbb{R}}$을 각각 잘 아는 $\mathbb{R}$-대수로 나타내라.
3. 두 스칼라 확대는 환으로 동형인가?
:::

:::solution
**1.** $\sqrt{2}$는 무리수이므로([[sqrt2-is-irrational|√2는 무리수이다]]) $a + b\sqrt{2} = a' + b'\sqrt{2}$이면 $b = b'$이고 $a = a'$이다. $b \ne b'$이면 $\sqrt{2} = (a - a')/(b' - b)$가 유리수가 되기 때문이다. 따라서 $\eta_2$는 하나로 정해진다. $\eta_2$가 덧셈을 보존하는 것은 계산에서 바로 나오고,
$$
\begin{aligned}
&(a + b\sqrt{2})(c + d\sqrt{2}) \\
&\quad = (ac + 2bd) \\
&\qquad + (ad + bc)\sqrt{2}
\end{aligned}
$$
에서 $\sqrt{2}$를 $-\sqrt{2}$로 모두 바꾸어도 같은 식이 성립하므로 곱셈도 보존한다. $\eta_2(1) = 1$이다.

**2.** 대수의 스칼라 확대의 (3)에 의해 $\eta_1$로 확대한 것은 $\mathbb{R}[X]/(X^2 - \sqrt{2})\mathbb{R}[X]$이고, $\eta_2$로 확대한 것은 $\eta_2(-\sqrt{2}) = \sqrt{2}$이므로 $\mathbb{R}[X]/(X^2 + \sqrt{2})\mathbb{R}[X]$이다. $c$를 $c^2 = \sqrt{2}$인 양의 실수라 하자. 두 몫환은 모두 $\mathbb{R}$ 위에서 $2$차원이다([[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)).

첫째 몫환에서, $f$를 $(f(c), f(-c))$로 보내는 $\mathbb{R}$-대수 준동형 $\mathbb{R}[X] \to \mathbb{R} \times \mathbb{R}$은 $X^2 - \sqrt{2}$를 $0$으로 보낸다. $1$과 $X$의 값 $(1, 1)$과 $(c, -c)$는 $c \ne 0$이므로 $\mathbb{R} \times \mathbb{R}$을 생성하고, 이 준동형은 전사이다. [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (1)과 (2)에 의해 $2$차원 공간에서 $2$차원 공간으로 가는 전사 준동형이 얻어지고, 이것은 동형사상이다. 곧 $\eta_1$에 의한 확대는 $\mathbb{R} \times \mathbb{R}$과 동형이다.

둘째 몫환에서, $f$를 $f(ci)$로 보내는 $\mathbb{R}$-대수 준동형 $\mathbb{R}[X] \to \mathbb{C}$는 $(ci)^2 + \sqrt{2} = 0$이므로 $X^2 + \sqrt{2}$를 $0$으로 보낸다. $1$과 $X$의 값 $1$과 $ci$는 $\mathbb{R}$ 위에서 $\mathbb{C}$를 생성하므로 이 준동형도 전사이고, 같은 까닭으로 동형사상을 준다. 곧 $\eta_2$에 의한 확대는 $\mathbb{C}$와 동형이다.

**3.** 동형이 아니다. $\mathbb{R} \times \mathbb{R}$에서는 $(1, 0)(0, 1) = (0, 0)$이지만 체 $\mathbb{C}$에는 곱해서 $0$이 되는 $0$ 아닌 두 원소가 없다. 스칼라 확대 $A_K$를 말할 때는 체 $K$만이 아니라 $\eta$도 정해야 한다.
:::

:::exercise[사원수의 텐서곱 안의 멱등원 네 개]
$A = \mathbf{H} \otimes_{\mathbb{R}} \mathbf{H}$라 하고 $u = \mathbf{i} \otimes \mathbf{i}$, $v = \mathbf{j} \otimes \mathbf{j}$로 둔다. $\alpha, \beta \in \{1, -1\}$에 대하여
$$
e_{\alpha, \beta} = \tfrac{1}{4}(1 + \alpha u)(1 + \beta v)
$$
라 하자.

1. $u^2$, $v^2$, $uv$, $vu$를 구하여라.
2. 네 원소 $e_{\alpha, \beta}$는 $0$이 아닌 멱등원이고, 서로 다른 둘의 곱은 $0$이며, 합은 $1$임을 보여라.
3. 2를 써서 $A \cong M_{4 \times 4}(\mathbb{R})$임을 보여라. $\mathbf{H} \cong \mathbf{H}^{\mathrm{op}}$라는 사실은 쓰지 않는다.
:::

:::solution
**1.** [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 곱셈과 [[quaternion|사원수]]의 (3)에 의해
$$
\begin{aligned}
u^2 &= \mathbf{i}^2 \otimes \mathbf{i}^2 = (-1)(-1)\,1 = 1, \\
v^2 &= \mathbf{j}^2 \otimes \mathbf{j}^2 = 1, \\
uv &= \mathbf{i}\mathbf{j} \otimes \mathbf{i}\mathbf{j} = \mathbf{k} \otimes \mathbf{k}, \\
vu &= \mathbf{j}\mathbf{i} \otimes \mathbf{j}\mathbf{i} \\
&= (-\mathbf{k}) \otimes (-\mathbf{k}) = \mathbf{k} \otimes \mathbf{k}
\end{aligned}
$$
이다. 특히 $uv = vu$이다.

**2.** $p_\alpha = \tfrac{1}{2}(1 + \alpha u)$, $q_\beta = \tfrac{1}{2}(1 + \beta v)$로 두면 $e_{\alpha, \beta} = p_\alpha q_\beta$이고 $p_\alpha$와 $q_\beta$는 교환한다. $u^2 = 1$이고 $\alpha^2 = 1$이므로
$$
\begin{aligned}
p_\alpha^2 &= \tfrac{1}{4}(1 + 2\alpha u + 1) = p_\alpha, \\
p_1p_{-1} &= \tfrac{1}{4}(1 - u^2) = 0, \\
p_1 + p_{-1} &= 1
\end{aligned}
$$
이다. $v^2 = 1$이므로 $q_1$, $q_{-1}$에도 같은 세 식이 성립한다. 따라서 $e_{\alpha, \beta}^2 = p_\alpha^2q_\beta^2 = e_{\alpha, \beta}$이고, $(\alpha, \beta) \ne (\alpha', \beta')$이면 $e_{\alpha, \beta}e_{\alpha', \beta'} = p_\alpha p_{\alpha'}\,q_\beta q_{\beta'} = 0$이다. 합은 $(p_1 + p_{-1})(q_1 + q_{-1}) = 1$이다. 전개하면
$$
\begin{aligned}
4e_{\alpha, \beta} = {}&1 \otimes 1 + \alpha\,\mathbf{i} \otimes \mathbf{i} \\
&+ \beta\,\mathbf{j} \otimes \mathbf{j} + \alpha\beta\,\mathbf{k} \otimes \mathbf{k}
\end{aligned}
$$
이다. $1, \mathbf{i}, \mathbf{j}, \mathbf{k}$가 일차독립이므로 체 위의 대수의 텐서곱의 (1)의 (iv)에 의해 이것은 $0$이 아니다.

**3.** [[central-simple-algebra|중심 단순 대수]]의 (2)의 (ii)와 (4)의 (iii)에 의해 $A$는 $\mathbb{R}$ 위의 $16$차원 중심 단순 대수이다. 그 (1)에 의해 $A \cong M_{n \times n}(D)$이고 $16 = n^2 \dim_{\mathbb{R}} D$인 자연수 $n$과 $\mathbb{R}$ 위의 중심 나눗셈대수 $D$가 있다. [[frobenius-theorem-on-real-division-algebras|실수 위의 나눗셈대수에 관한 프로베니우스 정리]]의 (2)에 의해 $\dim_{\mathbb{R}} D$는 $1$, $2$, $4$ 가운데 하나이므로 $n = 4$이거나 $n = 2$이다($\dim_{\mathbb{R}} D = 2$이면 $n^2 = 8$이 되어 안 된다).

네 멱등원을 $e_1, \dots, e_4$로 쓰고 $N_m = Ae_1 + \cdots + Ae_m$($0 \le m \le 4$)이라 하자. $1 \le m \le 4$이면 $N_{m-1}$의 모든 원소는 오른쪽에 $e_m$을 곱하면 $0$이 되지만 $e_me_m = e_m \ne 0$이다. 따라서 $e_m \notin N_{m-1}$이고 $N_{m-1} \ne N_m$이다. [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (3)의 (ii)에 의해 $\operatorname{len}_A A \ge 4$이다. 한편 [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (1)의 (iii)에 의해 $\operatorname{len}_A A = n$이다. 그러므로 $n = 4$이고 $\dim_{\mathbb{R}} D = 1$, 곧 $D = \mathbb{R}$이다. 따라서 $A \cong M_{4 \times 4}(\mathbb{R})$이다.
:::

:::exercise[두 원소를 양쪽에 곱한 것이 같을 조건]
$A$가 체 $k$ 위의 중심 단순 대수이고 $a, b \in A$라 하자.

1. 모든 $x \in A$에서 $axb = bxa$인 것은 정확히 $a$, $b$가 $k$ 위에서 일차종속일 때임을 보여라.
2. $A$가 유한차원 단순 대수라고만 하면 1이 거짓임을 보여라.
:::

:::solution
**1.** $a$, $b$가 일차종속이면 하나가 다른 하나의 스칼라배이다. $b = ca$($c \in k$)이면 $axb = c\,axa = bxa$이고, $a = cb$이면 $axb = c\,bxb = bxa$이다.

거꾸로 모든 $x$에서 $axb = bxa$라 하자. [[enveloping-algebra-criterion|반대환과의 텐서곱에 의한 판정]]의 $\Lambda_A$로 쓰면 $\Lambda_A(a \otimes b - b \otimes a)$가 영사상이라는 뜻이다. 그 (1)에 의해 $\Lambda_A$는 단사이므로 $A \otimes_k A^{\mathrm{op}}$에서
$$
a \otimes b + (-b) \otimes a = 0
$$
이다. $a$, $b$가 일차독립이면, 둘째 자리에 일차독립인 열 $b, a$가 있으므로 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (1)의 (iv)에 의해 첫째 자리의 $a$와 $-b$가 모두 $0$이 된다. 이것은 일차독립에 어긋난다. 따라서 $a$, $b$는 일차종속이다.

**2.** $k = \mathbb{R}$이고 $A = \mathbb{C}$이면 $A$는 체이므로 유한차원 단순 대수이다. 곱셈이 가환이므로 모든 $a, b, x$에서 $axb = bxa$이지만 $1$과 $i$는 $\mathbb{R}$ 위에서 일차독립이다. $Z(\mathbb{C}) = \mathbb{C} \ne \mathbb{R}$이어서 $\mathbb{C}$는 $\mathbb{R}$ 위의 중심 단순 대수가 아니다.
:::

:::exercise[위삼각행렬과의 텐서곱의 양쪽 아이디얼]
$k$가 체이고 $\mathcal{T}$가 $k$ 위의 $2 \times 2$ 위삼각행렬 전체의 대수라 하자. $A$는 $k$ 위의 중심 단순 대수이다.

1. $\mathcal{T}$의 양쪽 아이디얼은 정확히 $5$개임을 보여라.
2. $A \otimes_k \mathcal{T}$의 양쪽 아이디얼을 모두 적고, $\operatorname{Jac}(A \otimes_k \mathcal{T})$와 그 차원을 구하여라.
3. $A$ 대신 $k \times k$를 쓰면 $(k \times k) \otimes_k \mathcal{T}$의 양쪽 아이디얼은 몇 개인가?
:::

:::solution
**1.** $E_{1,1}, E_{1,2}, E_{2,2}$는 $\mathcal{T}$의 기저이다. $I$가 $\mathcal{T}$의 양쪽 아이디얼이고 $x = \alpha E_{1,1} + \beta E_{1,2} + \gamma E_{2,2} \in I$이면
$$
\begin{gathered}
E_{1,1}xE_{1,1} = \alpha E_{1,1}, \\
E_{1,1}xE_{2,2} = \beta E_{1,2}, \\
E_{2,2}xE_{2,2} = \gamma E_{2,2}
\end{gathered}
$$
도 $I$에 속한다. [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 (iv)에 의해 $I$는 부분공간이므로, $I$는 $I$에 속하는 $E_{1,1}, E_{1,2}, E_{2,2}$가 생성하는 부분공간이다. 또 $E_{1,1}E_{1,2} = E_{1,2}$, $E_{1,2}E_{2,2} = E_{1,2}$이므로 $E_{1,1} \in I$이거나 $E_{2,2} \in I$이면 $E_{1,2} \in I$이다. 따라서 $I$는 다음 다섯 가운데 하나이다.
$$
\begin{gathered}
\{O\}, \quad kE_{1,2}, \quad kE_{1,1} + kE_{1,2}, \\
kE_{1,2} + kE_{2,2}, \quad \mathcal{T}
\end{gathered}
$$

거꾸로 이 다섯은 모두 양쪽 아이디얼이다. $(1, 1)$ 성분을 읽는 함수와 $(2, 2)$ 성분을 읽는 함수는 $\mathcal{T}$에서 $k$로 가는 환 준동형이고, 그 핵이 각각 $kE_{1,2} + kE_{2,2}$와 $kE_{1,1} + kE_{1,2}$이며, 두 핵의 교집합이 $kE_{1,2}$이다. 핵과 두 아이디얼의 교집합은 양쪽 아이디얼이다. 다섯은 서로 다르므로 정확히 $5$개이다.

**2.** [[central-simple-algebra|중심 단순 대수]]의 (3)에 의해 $A \otimes_k \mathcal{T}$의 양쪽 아이디얼은 정확히 1의 다섯 $I$에 대한 $A \otimes_k I$이고 서로 다르다.

$R = A \otimes_k \mathcal{T}$라 하자. $\operatorname{Jac}(R)$은 양쪽 아이디얼이므로 $\operatorname{Jac}(R) = A \otimes_k I$인 $I$가 다섯 가운데 있다. $E_{1,2}E_{1,2} = O$이므로 $A \otimes_k kE_{1,2}$의 두 원소의 곱은 $0$이고, 이것은 멱영인 양쪽 아이디얼이다. [[radical-of-a-finite-dimensional-algebra|유한차원 대수의 근기]]의 (1)의 (ii)에 의해 $A \otimes_k kE_{1,2} \subseteq \operatorname{Jac}(R)$이고, 중심 단순 대수의 (3)의 역함수를 읽으면 $E_{1,2} \in I$이다.

$E_{1,1} \in I$라고 하면 $f = 1 \otimes E_{1,1} \in \operatorname{Jac}(R)$이고, [[jacobson-radical|제이컵슨 근기]]의 (2)의 (i)에 의해 $1 - f$는 가역원이다. 그런데 $f^2 = f$이므로 $(1 - f)f = 0$이고, $f \ne 0$이어서 모순이다. $E_{2,2} \in I$라고 해도 $f = 1 \otimes E_{2,2}$에 같은 계산을 하면 모순이다. 그러므로 $I = kE_{1,2}$이고
$$
\operatorname{Jac}(R) = A \otimes_k kE_{1,2}
$$
이다. 차원은 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (1)의 (iii)에 의해 $\dim_k A$이다.

**3.** $25$개이다. 체 위의 대수의 텐서곱의 (4)의 (iv)와 (ii)에 의해 $(k \times k) \otimes_k \mathcal{T} \cong \mathcal{T} \times \mathcal{T}$이다. $\mathfrak{a}$가 $\mathcal{T} \times \mathcal{T}$의 양쪽 아이디얼이면, $(x, y) \in \mathfrak{a}$일 때 $(1, 0)(x, y) = (x, 0)$과 $(0, 1)(x, y) = (0, y)$도 $\mathfrak{a}$에 속한다. 그래서 $I = \{x : (x, 0) \in \mathfrak{a}\}$와 $I' = \{y : (0, y) \in \mathfrak{a}\}$는 $\mathcal{T}$의 양쪽 아이디얼이고 $\mathfrak{a} = I \times I'$이다. 거꾸로 $I \times I'$은 언제나 양쪽 아이디얼이고 $(I, I')$이 다르면 다르다. 1에 의해 $5 \cdot 5 = 25$개이다. $k \times k$는 단순환이 아니므로 중심 단순 대수의 (3)을 쓸 수 없는 경우이다.
:::

:::exercise[크기가 소수인 행렬대수를 텐서곱으로 쪼개기]
$k$가 체이고 $n$이 자연수이며, $A$와 $B$가 유한차원 $k$-대수이고 $k$-대수로서 $A \otimes_k B \cong M_{n \times n}(k)$라 하자.

1. $A$와 $B$는 $k$ 위의 중심 단순 대수이고 $\deg A \cdot \deg B = n$임을 보여라.
2. $n$이 소수이면 $A = k$이거나 $B = k$임을 보여라.
3. $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면 $A$와 $B$는 모두 $k$ 위의 행렬대수임을 보여라. $k = \mathbb{R}$이면 이것이 거짓임을 보여라.
:::

:::solution
**1.** $M_{n \times n}(k)$는 [[central-simple-algebra|중심 단순 대수]]의 (2)의 (ii)에 의해 중심 단순 대수이므로, 그와 동형인 $A \otimes_k B$도 그 (2)의 (i)에 의해 중심 단순 대수이다. [[enveloping-algebra-criterion|반대환과의 텐서곱에 의한 판정]]의 (3)에 의해 $A$와 $B$는 중심 단순 대수이다. [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 (2)의 (ii)에 의해 $\deg A \cdot \deg B = \deg M_{n \times n}(k)$이고, $\dim_k M_{n \times n}(k) = n^2$이므로 오른쪽은 $n$이다.

**2.** $n$이 소수이면 1에 의해 $\deg A = 1$이거나 $\deg B = 1$이다. 유한 확대에서의 분해와 차수의 (2)의 (iii)에 의해 차수가 $1$인 중심 단순 대수는 $k$이다.

**3.** $k$가 대수적으로 닫힌 체이면 유한 확대에서의 분해와 차수의 (5)에 의해 $k$ 위의 모든 중심 단순 대수가 어떤 $d$에 대하여 $M_{d \times d}(k)$와 동형이므로, 1에 의해 $A$와 $B$도 그렇다.

$k = \mathbb{R}$이라 하자. [[quaternion|사원수]]의 (5)의 (ii)에 의해 켤레는 동형사상 $\mathbf{H} \to \mathbf{H}^{\mathrm{op}}$이므로, 반대환과의 텐서곱에 의한 판정의 (1)에 의해 $\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H} \cong M_{4 \times 4}(\mathbb{R})$이다. $\mathbf{H}$는 나눗셈환이고 $4$차원이므로 $\mathbb{R}$ 위의 행렬대수와 동형이 아니다. $\mathbb{R}$ 위의 $4$차원 행렬대수는 $M_{2 \times 2}(\mathbb{R})$뿐이고, 거기에서는 $E_{1,2}E_{1,2} = O$이기 때문이다.
:::

:::exercise[사원수 성분의 행렬이 가역인지 알아보기]
$\mathbb{R}$ 위의 중심 단순 대수 $M_{2 \times 2}(\mathbf{H})$에서
$$
x = \begin{pmatrix} 1 & \mathbf{i} \\ \mathbf{j} & -\mathbf{k} \end{pmatrix}, \qquad
y = \begin{pmatrix} 1 & \mathbf{j} \\ \mathbf{i} & -\mathbf{k} \end{pmatrix}
$$
라 하자. $y$는 $x$의 행과 열을 맞바꾼 것이다.

1. $xz = O$이고 $z \ne O$인 $z \in M_{2 \times 2}(\mathbf{H})$를 찾아라.
2. 첫째 행의 왼쪽에 사원수를 곱해 둘째 행에 더하는 연산을 $y$에 하고, 이것으로 $y$가 가역원임을 보여라.
3. $\operatorname{nrd}(x) = 0$이고 $\operatorname{nrd}(y) = 4$임을 보여라. 여기서 $\operatorname{nrd}$는 실수를 복소수로 읽는 $\eta : \mathbb{R} \to \mathbb{C}$로 정한 [[reduced-trace-and-norm|축소 노름]]이다.
4. $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$를 $ad - bc$로 보내는 함수는 $\mathbf{H}$ 위에서 가역인지를 알려 주는가?
:::

:::solution
**1.** $z = \begin{pmatrix} -\mathbf{i} & 0 \\ 1 & 0 \end{pmatrix}$로 둔다. $\mathbf{j}\mathbf{i} = -\mathbf{k}$이므로 $xz$의 첫째 열의 두 성분은
$$
\begin{gathered}
-\mathbf{i} + \mathbf{i} = 0, \\
\mathbf{j}(-\mathbf{i}) - \mathbf{k} = \mathbf{k} - \mathbf{k} = 0
\end{gathered}
$$
이고 둘째 열은 $0$이다. 따라서 $xz = O$이다.

**2.** 첫째 행의 왼쪽에 $-\mathbf{i}$를 곱해 둘째 행에 더하면, $\mathbf{i}\mathbf{j} = \mathbf{k}$이므로
$$
\begin{pmatrix} 1 & 0 \\ -\mathbf{i} & 1 \end{pmatrix} y
= \begin{pmatrix} 1 & \mathbf{j} \\ 0 & -2\mathbf{k} \end{pmatrix}
$$
이다. 왼쪽에 곱한 행렬을 $w$, 오른쪽을 $t$라 하자. $w$는 $\begin{pmatrix} 1 & 0 \\ \mathbf{i} & 1 \end{pmatrix}$을 역원으로 갖는다. $t$는
$$
\begin{pmatrix} 1 & -\mathbf{j}(-2\mathbf{k})^{-1} \\ 0 & (-2\mathbf{k})^{-1} \end{pmatrix}
$$
을 오른쪽에 곱하면 $I_2$가 되므로 오른쪽 역원을 갖고, 유한차원 대수에서는 이것으로 가역원이다([[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (4)의 (i)). 따라서 $y = w^{-1}t$는 가역원이다.

**3.** $x$는 1에 의해 가역원이 아니므로 [[reduced-trace-and-norm|축소 대각합과 축소 노름]]의 (3)에 의해 $\operatorname{nrd}(x) = 0$이다.

$\mathbf{H}$의 원소는 $M_{2 \times 2}(\mathbb{C})$의 행렬이다. $a \in M_{2 \times 2}(\mathbf{H})$의 네 성분을 $2 \times 2$ 복소 행렬로 써서 만든 $4 \times 4$ 복소 행렬을 $\beta(a)$라 하자. [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (4)의 (i)과 (6)의 (i)에 의해 $\beta : M_{2 \times 2}(\mathbf{H}) \to M_{4 \times 4}(\mathbb{C})$는 $1$을 $1$로 보내는 환 준동형이고, 실수배를 보존한다. [[base-change-of-an-algebra|대수의 스칼라 확대]]의 (1)의 (iii)에 의해 $\varphi(s \otimes a) = s\,\beta(a)$인 $\mathbb{C}$-대수 준동형 $\varphi : M_{2 \times 2}(\mathbf{H})_{\mathbb{C}} \to M_{4 \times 4}(\mathbb{C})$가 있다. 왼쪽은 [[central-simple-algebra|중심 단순 대수]]의 (4)의 (iv)에 의해 단순환이므로 $\varphi$는 단사이고, 양쪽의 $\mathbb{C}$ 위의 차원이 모두 $16$이므로 동형사상이다. 그러므로 $\operatorname{nrd}(a) = \det \beta(a)$이다.

축소 노름은 곱을 보존하므로 $\operatorname{nrd}(w)\operatorname{nrd}(y) = \operatorname{nrd}(t)$이다. $\beta(w)$는
$$
\beta(w) = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ -i & 0 & 1 & 0 \\ 0 & i & 0 & 1 \end{pmatrix}
$$
이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (2)의 첫째 열 전개를 쓴다. $-i$에 곱해지는 소행렬은 첫째 행이 $0$이므로 행렬식이 $0$이고, 남는 $3 \times 3$ 행렬에서도 같은 일이 일어난다. 따라서 $\det \beta(w) = 1$이다. $\beta(t)$는
$$
\beta(t) = \begin{pmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & -1 & 0 \\ 0 & 0 & 0 & -2i \\ 0 & 0 & -2i & 0 \end{pmatrix}
$$
이고, 첫째 열 전개를 두 번 하면
$$
\begin{aligned}
\det \beta(t) &= \det \begin{pmatrix} 0 & -2i \\ -2i & 0 \end{pmatrix} \\
&= -(-2i)^2 = 4
\end{aligned}
$$
이다. 따라서 $\operatorname{nrd}(y) = 4$이다.

**4.** 알려 주지 않는다. $x$에서는 $1 \cdot (-\mathbf{k}) - \mathbf{i}\mathbf{j} = -2\mathbf{k} \ne 0$이지만 $x$는 가역원이 아니고, $y$에서는 $1 \cdot (-\mathbf{k}) - \mathbf{j}\mathbf{i} = -\mathbf{k} + \mathbf{k} = 0$이지만 $y$는 가역원이다. 가역인지는 축소 노름으로 정해진다. 또 $x$는 가역원이 아닌데 행과 열을 맞바꾼 $y$는 가역원이므로, 가환환이 아닌 환 위에서는 전치가 가역성을 보존하지 않는다.
:::

:::exercise[축소 대각합이 정하는 쌍선형 형식]
$A$가 체 $k$ 위의 중심 단순 대수이고 $d = \deg A$라 하자. $A$를 분해하는 체 $K$와 $\eta : k \to K$로 정한 [[reduced-trace-and-norm|축소 대각합]] $\operatorname{trd} : A \to K$를 쓴다.

1. $x \in A$이고 모든 $y \in A$에서 $\operatorname{trd}(xy) = 0$이면 $x = 0$임을 보여라.
2. $T(x, y) = \operatorname{tr} L_{xy}$가 $A$의 [[trace-form-criterion|대각합 형식]]일 때, $A^{\perp} = \{0\}$인 것은 정확히 $k$의 표수가 $d$를 나누지 않을 때임을 보여라. 나누면 $A^{\perp}$는 무엇인가?
:::

:::solution
**1.** 모든 $y \in A$에서 $\operatorname{trd}(xy) = 0$인 $x$ 전체를 $I$라 하자. [[reduced-trace-and-norm|축소 대각합과 축소 노름]]의 (2)의 (i)에 의해 $I$는 덧셈군 $A$의 부분군이다. $x \in I$이고 $z \in A$이면 모든 $y$에서
$$
\begin{aligned}
\operatorname{trd}\bigl((xz)y\bigr) &= \operatorname{trd}\bigl(x(zy)\bigr) = 0, \\
\operatorname{trd}\bigl((zx)y\bigr) &= \operatorname{trd}\bigl(z(xy)\bigr) \\
&= \operatorname{trd}\bigl(x(yz)\bigr) = 0
\end{aligned}
$$
이므로 $I$는 양쪽 아이디얼이다. $A$는 단순환이므로 $I = \{0\}$이거나 $I = A$이다.

$I = A$라 하면 모든 $a \in A$에서 $\operatorname{trd}(a) = \operatorname{trd}(a \cdot 1) = 0$이다. $\operatorname{trd}$를 정하는 $K$-대수의 동형사상을 $\varphi : A_K \to M_{d \times d}(K)$라 하자. $A_K$의 모든 원소는 $s \otimes a = s(1 \otimes a)$ 꼴의 원소의 유한 합이고 $\operatorname{tr}\varphi(s \otimes a) = s \operatorname{trd}(a) = 0$이므로, $\operatorname{tr}$은 $M_{d \times d}(K)$ 전체에서 $0$이다. 그러나 $\operatorname{tr} E_{1,1} = 1 \ne 0$이므로 모순이다. 따라서 $I = \{0\}$이다.

**2.** 축소 대각합과 축소 노름의 (4)에 의해 $\eta(T(x, y)) = d \cdot \operatorname{trd}(xy)$이다. $\eta$는 단사이므로 $K$의 표수는 $k$의 표수와 같고, $K$에서 $d \cdot 1 \ne 0$인 것은 정확히 $k$의 표수가 $d$를 나누지 않을 때이다(표수가 $0$이면 언제나 그렇다).

표수가 $d$를 나누지 않으면, $T(x, y) = 0$인 것과 $\operatorname{trd}(xy) = 0$인 것이 같으므로 $A^{\perp}$는 1의 $I$이고 $\{0\}$이다. 표수가 $d$를 나누면 모든 $x$, $y$에서 $\eta(T(x, y)) = 0$이고 $\eta$가 단사이므로 $T(x, y) = 0$이다. 곧 $A^{\perp} = A \ne \{0\}$이다.

[[trace-form-criterion|대각합 형식에 의한 반단순 판정]]의 (4)는 $A = M_{p \times p}(k)$, $\operatorname{char} k = p$에서 $T$가 $0$임을 말한다. 이 문제의 2에 의해 그것은 행렬대수만의 일이 아니라, 표수가 차수를 나누는 모든 중심 단순 대수에서 일어난다. 그때도 1에 의해 축소 대각합은 $0$이 아닌 정보를 준다.
:::
