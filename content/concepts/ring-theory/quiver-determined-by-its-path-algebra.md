---
title: 경로 대수가 퀴버를 정한다
title_en: The Path Algebra Determines the Quiver
aliases: [경로 대수의 동형과 퀴버의 동형, isomorphic path algebras, quiver of an algebra]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 동형인 두 퀴버의 경로 대수는 동형이다. 거꾸로 비순환 퀴버의 경로 대수와 동형인 경로 대수를 가진 퀴버는 그 퀴버와 동형이다. 꼭짓점은 경로 대수를 근기로 나눈 몫의 멱등원으로, 화살표는 근기를 근기의 제곱으로 나눈 몫에서 되찾는다. 그래서 세 점을 이은 줄의 화살표 방향을 바꾸면 경로 대수가 달라진다.
requires: [field, homomorphism-through-a-quotient-ring, tensor-algebra, left-module, jacobson-radical, quiver, path-in-a-quiver, path-algebra, radical-of-the-path-algebra]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.31, p.13"
    checked: original
    note: "경로 대수의 정의만 여기에서 가져온다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 거짓이던 직관 문장 하나와 너무 넓던 단원 글의 문장들을 좁혔다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$, $Q'$은 [[quiver|퀴버]]이다. 퀴버의 동형과 $\cong$은 그 항목의 것이고, 비순환 퀴버는 [[path-in-a-quiver|퀴버의 경로]]의 것이다. $FQ$, $FQ'$은 [[path-algebra|경로 대수]]이고 $\varepsilon_i$는 그 항목의 것이다. $FQ'$에서는 꼭짓점 $k$의 길이가 $0$인 경로를 $\varepsilon'_k$로 쓴다. $\operatorname{Jac}$는 [[jacobson-radical|제이컵슨 근기]]이고, 근기의 제곱은 [[left-module|왼쪽 가군]]의 (9)의 아이디얼의 거듭제곱이다. $F$-대수의 동형사상은 전단사인 대수 준동형([[tensor-algebra|텐서 대수]])이고, 그런 것이 있을 때 $FQ \cong FQ'$으로 쓴다.

1. (퀴버의 동형에서) $(\pi_0, \pi_1)$이 $Q$에서 $Q'$으로의 동형사상이면, $\varepsilon_i$를 $\varepsilon'_{\pi_0(i)}$로, 화살표 $a$를 $\pi_1(a)$로 보내는 $F$-대수의 동형사상 $FQ \to FQ'$이 정확히 하나 있다. 여기서 $Q$는 비순환 퀴버가 아니어도 된다.
2. (경로 대수의 동형에서) $Q$가 비순환 퀴버이고 $\theta : FQ \to FQ'$이 $F$-대수의 동형사상이라 하자.
   - (i) $Q'$도 비순환 퀴버이다.
   - (ii) 모든 $i \in Q_0$에서 $\theta(\varepsilon_i) - \varepsilon'_{\pi(i)} \in \operatorname{Jac}(FQ')$인 함수 $\pi : Q_0 \to Q'_0$이 정확히 하나 있고, $\pi$는 전단사이다.
   - (iii) 모든 $i, j \in Q_0$에서 $i$에서 $j$로 가는 $Q$의 화살표의 개수는 $\pi(i)$에서 $\pi(j)$로 가는 $Q'$의 화살표의 개수와 같다. 따라서 $Q \cong Q'$이다.
3. (결론) $Q$가 비순환 퀴버이면, $FQ \cong FQ'$인 것은 정확히 $Q \cong Q'$일 때이다.
4. (꼭짓점과 화살표의 개수) $Q$가 비순환 퀴버이고 $J = \operatorname{Jac}(FQ)$이면 $|Q_0| = \dim_F FQ/J$이고 $|Q_1| = \dim_F J/J^2$이다.
:::

:::english
$F$ is a field and $Q$, $Q'$ are quivers. Isomorphisms of quivers and $\cong$ are as in the item on quivers, and acyclic quivers are as in the item on paths. $FQ$, $FQ'$ are the path algebras, with $\varepsilon_i$ as in that item. In $FQ'$ the path of length $0$ at a vertex $k$ is written $\varepsilon'_k$. $\operatorname{Jac}$ is the Jacobson radical, and the square of the radical is the power of an ideal in (9) of the item on left modules. An isomorphism of $F$-algebras is a bijective algebra homomorphism, and we write $FQ \cong FQ'$ when there is one.

1. (From an isomorphism of quivers) If $(\pi_0, \pi_1)$ is an isomorphism from $Q$ to $Q'$, there is exactly one isomorphism of $F$-algebras $FQ \to FQ'$ sending $\varepsilon_i$ to $\varepsilon'_{\pi_0(i)}$ and each arrow $a$ to $\pi_1(a)$. Here $Q$ need not be acyclic.
2. (From an isomorphism of path algebras) Let $Q$ be acyclic and let $\theta : FQ \to FQ'$ be an isomorphism of $F$-algebras.
   - (i) $Q'$ is also acyclic.
   - (ii) There is exactly one function $\pi : Q_0 \to Q'_0$ with $\theta(\varepsilon_i) - \varepsilon'_{\pi(i)} \in \operatorname{Jac}(FQ')$ for all $i \in Q_0$, and $\pi$ is a bijection.
   - (iii) For all $i, j \in Q_0$ the number of arrows of $Q$ from $i$ to $j$ equals the number of arrows of $Q'$ from $\pi(i)$ to $\pi(j)$. Hence $Q \cong Q'$.
3. (Conclusion) If $Q$ is acyclic, then $FQ \cong FQ'$ if and only if $Q \cong Q'$.
4. (Numbers of vertices and arrows) If $Q$ is acyclic and $J = \operatorname{Jac}(FQ)$, then $|Q_0| = \dim_F FQ/J$ and $|Q_1| = \dim_F J/J^2$.
:::

## 직관

경로 대수를 원소의 이름을 지운 채로 받았다고 합시다. 어느 원소가 꼭짓점이고 어느 원소가 화살표인지 적혀 있지 않습니다. 그래도 퀴버를 되찾을 수 있을까요?

비순환 퀴버에서는 근기가 도와줍니다. 근기는 환의 덧셈과 곱셈만으로 정해지는데, 그것이 바로 길이가 $1$ 이상인 경로가 생성하는 부분공간입니다. 근기로 나누면 꼭짓점마다 체가 하나씩 남습니다. 이 대수에서 더 작은 멱등원 둘로 나뉘지 않는 멱등원이 꼭짓점입니다. 근기를 근기의 제곱으로 나누면 화살표만 남습니다.

동형사상 $\theta$가 $\varepsilon_i$를 꼭 $\varepsilon'_k$로 보낼 필요는 없습니다. 길이가 $1$ 이상인 경로가 조금 섞일 수 있습니다. 섞인 부분은 근기에 있으므로, 근기의 원소에 곱하면 근기의 제곱에 들어가고 화살표를 세는 데에는 영향을 주지 않습니다. 화살표가 화살표로 가지도 않을 수 있습니다. 겹화살표는 서로 섞인 일차결합으로 갈 수 있습니다. 그래서 되찾는 것은 화살표 하나하나가 아니라 두 꼭짓점 사이의 화살표의 개수입니다.

## 증명

:::idea
동형사상은 근기를 근기로, 근기의 제곱을 근기의 제곱으로 보낸다. 근기로 나눈 몫 $F \times \cdots \times F$에서 꼭짓점의 멱등원을 환의 성질로 가려내어 꼭짓점의 전단사를 얻고, 근기를 그 제곱으로 나눈 몫의 차원으로 화살표를 센다.
:::

:::hint
$F \times \cdots \times F$의 멱등원은 성분이 모두 $0$이나 $1$인 원소이다. 이 가운데 곱이 $0$인 두 개의 $0$ 아닌 멱등원의 합으로 쓰이지 않는 것은 무엇인가?
:::

:::hint
$\theta(\varepsilon_i) = \varepsilon'_{\pi(i)} + r_i$로 쓰고 $\theta(\varepsilon_jx\varepsilon_i)$를 전개한다. $r_i$나 $r_j$가 든 항은 근기의 제곱에 속한다.
:::

:::proof
**(1).** $F$-대수 $FQ'$에서 $e_i = \varepsilon'_{\pi_0(i)}$, $x_a = \pi_1(a)$로 두자. $\pi_0$이 전단사이므로 $\sum_{i \in Q_0} e_i = 1$이고, $e_ie_i = e_i$이며 $i \ne j$이면 $e_ie_j = 0$이다. $\pi_1(a)$의 시작점은 $\pi_0(\mathsf{s}(a))$, 끝점은 $\pi_0(\mathsf{t}(a))$이므로 $e_{\mathsf{t}(a)}x_a = x_a = x_ae_{\mathsf{s}(a)}$이다. [[path-algebra|경로 대수]]의 (5)에 의해 말한 값을 갖는 $F$-대수 준동형 $\Theta : FQ \to FQ'$이 정확히 하나 있다. 역함수의 쌍 $(\pi_0^{-1}, \pi_1^{-1})$도 퀴버의 동형사상이므로 같은 방법으로 $\Theta' : FQ' \to FQ$를 얻는다. $\Theta' \circ \Theta$는 모든 $\varepsilon_i$와 모든 화살표를 자기 자신으로 보내는 $F$-대수 준동형이고 항등함수도 그러므로, (5)의 유일성에 의해 $\Theta' \circ \Theta$는 항등함수이다. $\Theta \circ \Theta'$은 모든 $\varepsilon'_k$와 $Q'$의 모든 화살표를 자기 자신으로 보내므로, $Q'$에 (5)의 유일성을 쓰면 항등함수이다. 따라서 $\Theta$는 동형사상이다.

**(2)의 (i).** 경로 대수의 (3)에 의해 $FQ$는 유한차원이고, $\theta$는 선형인 전단사이므로 $FQ'$도 유한차원이다. 같은 (3)을 $Q'$에 쓰면 $Q'$은 비순환이다.

아래에서 $\mathfrak{r} = \mathfrak{r}_Q$, $\mathfrak{r}' = \mathfrak{r}_{Q'}$은 [[radical-of-the-path-algebra|경로 대수의 근기]]의 화살표 아이디얼이다. 그 항목의 (2)의 (ii)에 의해 $\mathfrak{r} = \operatorname{Jac}(FQ)$, $\mathfrak{r}' = \operatorname{Jac}(FQ')$이다. 근기의 정의는 환의 연산과 $1$만 쓰므로 $\theta(\mathfrak{r}) = \mathfrak{r}'$이다. $\mathfrak{r}^2$의 원소는 $\mathfrak{r}$의 두 원소의 곱의 유한 합이므로 $\theta(\mathfrak{r}^2) = \mathfrak{r}'^2$이다.

**(2)의 (ii).** [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (4)를 $\theta$와 $\theta^{-1}$에 쓰면, $x + \mathfrak{r}$을 $\theta(x) + \mathfrak{r}'$으로 보내는 함수 $\bar\theta : FQ/\mathfrak{r} \to FQ'/\mathfrak{r}'$은 $1$을 $1$로 보내는 환 동형사상이다.

환 $R$의 멱등원 $e \ne 0$이 "나뉘지 않는다"는 것을, $e = f + g$이고 $fg = gf = 0$인 $0$이 아닌 멱등원 $f$, $g$가 없다는 뜻으로 쓰자. $R = \prod_{l=1}^{n} F$에서 $f$가 멱등원인 것은 모든 성분이 $c^2 = c$를 만족하는 것이고, $F$는 체이므로 모든 성분이 $0$이거나 $1$인 것이다. $0$이 아닌 멱등원 $e$에서 $1$인 성분이 둘 이상이면, 그 자리 가운데 하나만 $1$로 남긴 원소 $f$와 $g = e - f$가 $e$를 나눈다. $1$인 성분이 하나이고 $e = f + g$, $fg = 0$이면, $f$와 $g$에서 $1$인 자리는 겹치지 않으므로 $1$인 자리의 개수가 더해져 $f$나 $g$가 $0$이다. 따라서 나뉘지 않는 멱등원은 정확히 한 성분만 $1$인 $n$개의 원소이다.

경로 대수의 근기의 (1)의 (i)의 동형사상으로 옮기면, $FQ/\mathfrak{r}$의 나뉘지 않는 멱등원은 정확히 $\varepsilon_i + \mathfrak{r}$($i \in Q_0$)이고 이들은 서로 다르다. $FQ'/\mathfrak{r}'$에서는 정확히 $\varepsilon'_k + \mathfrak{r}'$($k \in Q'_0$)이고 이들도 서로 다르다. 환 동형사상 $\bar\theta$와 그 역함수는 나뉘지 않는 멱등원을 나뉘지 않는 멱등원으로 보내므로, 모든 $i$에서 $\bar\theta(\varepsilon_i + \mathfrak{r}) = \varepsilon'_{\pi(i)} + \mathfrak{r}'$인 전단사 $\pi : Q_0 \to Q'_0$이 있다. 이 식은 $\theta(\varepsilon_i) - \varepsilon'_{\pi(i)} \in \mathfrak{r}'$이라는 것이고, $\varepsilon'_k + \mathfrak{r}'$들이 서로 다르므로 이런 $\pi$는 하나뿐이다.

**(2)의 (iii).** $i, j \in Q_0$에 대하여
$$
\begin{aligned}
B_{j,i} &= \{\varepsilon_j x\varepsilon_i + \mathfrak{r}^2 : x \in \mathfrak{r}\}, \\
B'_{j,i} &= \{\varepsilon'_{\pi(j)} y\,\varepsilon'_{\pi(i)} + \mathfrak{r}'^2 : y \in \mathfrak{r}'\}
\end{aligned}
$$
로 두자. 경로 대수의 근기의 (1)의 (iii)에 의해 $B_{j,i}$는 $\mathfrak{r}/\mathfrak{r}^2$의 부분공간이고 그 차원은 $i$에서 $j$로 가는 $Q$의 화살표의 개수이며, $B'_{j,i}$는 $\mathfrak{r}'/\mathfrak{r}'^2$의 부분공간이고 그 차원은 $\pi(i)$에서 $\pi(j)$로 가는 $Q'$의 화살표의 개수이다. $\theta(\mathfrak{r}) = \mathfrak{r}'$이고 $\theta(\mathfrak{r}^2) = \mathfrak{r}'^2$이므로, $x + \mathfrak{r}^2$을 $\theta(x) + \mathfrak{r}'^2$으로 보내는 함수 $\tau : \mathfrak{r}/\mathfrak{r}^2 \to \mathfrak{r}'/\mathfrak{r}'^2$은 벡터공간의 동형사상이다.

$r_i = \theta(\varepsilon_i) - \varepsilon'_{\pi(i)} \in \mathfrak{r}'$이라 하자. $x \in \mathfrak{r}$이고 $y = \theta(x) \in \mathfrak{r}'$이면
$$
\begin{aligned}
\theta(\varepsilon_jx\varepsilon_i) &= (\varepsilon'_{\pi(j)} + r_j)\,y\,(\varepsilon'_{\pi(i)} + r_i) \\
&= \varepsilon'_{\pi(j)}y\,\varepsilon'_{\pi(i)} + \varepsilon'_{\pi(j)}y\,r_i \\
&\quad + r_jy\,\varepsilon'_{\pi(i)} + r_jy\,r_i
\end{aligned}
$$
이다. $\mathfrak{r}'$과 $\mathfrak{r}'^2$은 양쪽 아이디얼이고 $y, r_i, r_j \in \mathfrak{r}'$이므로 뒤의 세 항은 $\mathfrak{r}'^2$에 속한다. 따라서 $\tau(\varepsilon_jx\varepsilon_i + \mathfrak{r}^2) = \varepsilon'_{\pi(j)}y\,\varepsilon'_{\pi(i)} + \mathfrak{r}'^2$이다. $x$가 $\mathfrak{r}$ 전체를 움직이면 $y = \theta(x)$는 $\mathfrak{r}'$ 전체를 움직이므로 $\tau(B_{j,i}) = B'_{j,i}$이다. $\tau$는 동형사상이므로 두 차원이 같고, 화살표의 개수가 같다. [[quiver|퀴버]]의 (5)의 (ii)에 의해 $(\pi, \pi_1)$이 $Q$에서 $Q'$으로의 동형사상인 $\pi_1$이 있다.

**(3).** (1)과 (2)이다.

**(4).** $J = \mathfrak{r}$이다. 경로 대수의 근기의 (1)의 (i)에 의해 $FQ/J$는 $F$를 $|Q_0|$개 곱한 직곱과 동형이므로 차원이 $|Q_0|$이다. 같은 항목의 (1)의 (ii)에 의해 $J$는 길이가 $1$ 이상인 경로 전체를, $J^2$은 길이가 $2$ 이상인 경로 전체를 기저로 가지므로 $J/J^2$은 화살표 $a$의 $a + J^2$ 전체를 기저로 갖는다.
:::

## 예시와 반례

:::example[세 점을 이은 줄의 방향]
꼭짓점 $1$, $2$, $3$을 이은 줄의 방향 네 가지 $1 \to 2 \to 3$, $1 \leftarrow 2 \leftarrow 3$, $1 \to 2 \leftarrow 3$, $1 \leftarrow 2 \to 3$을 봅시다. 앞의 둘은 $1$과 $3$을 바꾸면 서로 동형이고 경로 대수는 $6$차원입니다. 뒤의 둘은 길이가 $2$인 경로가 없어 경로 대수가 $5$차원입니다. 뒤의 둘은 차원이 같고 꼭짓점과 화살표의 개수도 같지만, 화살표가 둘 들어오는 꼭짓점은 $1 \to 2 \leftarrow 3$에만 있으므로 퀴버가 동형이 아니고, 따라서 경로 대수도 동형이 아닙니다. 뒤의 둘은 서로 반대 퀴버이므로 한쪽의 경로 대수는 다른 쪽의 경로 대수의 반대환과 동형입니다.
:::

:::example[꼭짓점이 꼭짓점으로 가지 않는 동형사상]
$a : 1 \to 2$에서 $u = 1 + a$라 하면 $aa = 0$이므로 $u^{-1} = 1 - a$입니다. $\theta(x) = uxu^{-1}$은 $FQ$에서 $FQ$로의 $F$-대수의 동형사상이고
$$
\begin{aligned}
\theta(\varepsilon_1) &= (1 + a)\varepsilon_1(1 - a) \\
&= \varepsilon_1 + a
\end{aligned}
$$
입니다. $\varepsilon_1a = 0$이기 때문입니다. $\varepsilon_1$이 길이가 $0$인 경로로 가지 않지만, 근기의 원소 $a$만큼만 다르므로 $\pi(1) = 1$입니다.
:::

:::counterexample[꼭짓점과 화살표의 개수만으로는 퀴버가 정해지지 않는다]
$1 \to 2 \to 3$과 $1 \to 2 \leftarrow 3$은 꼭짓점이 셋이고 화살표가 둘입니다. (4)의 두 수는 같지만 경로 대수는 차원부터 다릅니다. 두 꼭짓점을 정하고 그 사이의 화살표를 세는 (2)의 (iii)이 필요합니다.
:::

:::counterexample[비순환이 아니면 이 증명을 쓸 수 없다]
고리 퀴버의 경로 대수 $F[X]$에서는 근기가 $\{0\}$이어서 $\operatorname{Jac}(FQ)$와 화살표 아이디얼이 다릅니다. $X$를 $X + 1$로 보내는 동형사상은 화살표 아이디얼을 다른 아이디얼로 보냅니다. $\dim_F FQ/\operatorname{Jac}(FQ)$는 정해지지도 않으므로 (4)도 성립하지 않습니다. 이것은 증명이 막힌다는 뜻이고, 이 퀴버와 동형이 아닌 퀴버가 같은 경로 대수를 갖는다는 뜻은 아닙니다.
:::

## 확인 질문

:::check[꼭짓점이 하나인 비순환 퀴버의 경로 대수는 무엇일까요?]
비순환이면 고리가 없으므로 화살표가 없고, 경로 대수는 $F$입니다. 정리에 따르면 경로 대수가 $F$와 동형인 퀴버는 꼭짓점 하나에 화살표가 없는 퀴버뿐입니다.
:::

:::check[비순환 퀴버와 그 반대 퀴버의 경로 대수가 동형인 때는 언제일까요?]
두 퀴버가 동형일 때, 곧 화살표의 방향을 모두 뒤집은 것이 이름을 바꾸면 처음과 같을 때입니다. $1 \to 2 \to 3$은 그렇고 $1 \to 2 \leftarrow 3$은 그렇지 않습니다.
:::
