---
title: 컵곱과 코호몰로지 환
title_en: The Cup Product and the Cohomology Ring
aliases: [컵곱, 코호몰로지 환, 교차곱, 코사슬의 곱, cup product, cohomology ring, cross product, external product]
kind: definition
field: algebraic-topology
msc: ["55N45"]
level: grad
summary: 특이 단체의 앞 면에서 잰 값과 뒤 면에서 잰 값을 곱해 두 코사슬의 컵곱을 정의한다. 코경계에 대한 라이프니츠 규칙을 증명해 코호몰로지에 곱을 내리고, 결합법칙과 단위원과 자연성으로 코호몰로지 전체가 등급을 지키는 대수가 됨을 보인다. 곱공간의 교차곱과의 관계, 0차에서의 곱, 서로소인 조각에서의 곱을 함께 적는다.
requires: [module, singular-cohomology, singular-simplex-and-chain-complex, tensor-algebra, singular-homology-and-path-components, bilinear-map-of-modules, direct-sum-of-modules, product-topology, finite-sums-in-a-ring]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "28 Products in cohomology, Construction 28.1–Proposition 28.3, pp. 81–83; 29 Cup product, continued, Definition 29.1, p. 83"
    checked: original
    note: "출처는 두 공간의 코사슬의 교차곱을 먼저 정하고 대각사상으로 당겨 컵곱을 얻는다. 그 식에는 부호 (−1)^{pq} 가 붙는다. 이 항목은 컵곱을 부호 없이 바로 정하고, 교차곱을 두 사영으로 당긴 것의 컵곱으로 정한다. 출처의 코경계 부호에서는 이 부호를 붙여야 라이프니츠 규칙이 같은 꼴이 된다. 결합법칙과 단위원은 출처에 있고, 등급 대수의 정의는 Definition 29.1 이다. 82쪽은 0차 코호몰로지가 경로 성분의 집합에서 계수환으로 가는 함수의 환이라고 적으며, (4)의 첫 문장과 같다."
  - ref: chen-napkin
    loc: "Application of cohomology 장, tex/homology/cup-product.tex:280–428, 대각사상과 교차곱 tex/homology/cup-product.tex:838–847, 교차곱의 정의 tex/homology/cup-product.tex:904–924"
    checked: original
    note: "출처의 컵곱과 코경계는 이 항목의 것과 같고, 라이프니츠 규칙의 증명은 합을 직접 계산하라고만 적는다. 이 항목은 빠지는 꼭짓점의 번호를 셋으로 나누어 계산한다. 322–348행의 원환면의 예는 정사각형을 두 삼각형으로 나누어 두 1차 코사이클의 컵곱의 값을 구하는 것으로, 예 '원환면에서 0이 아닌 컵곱'과 같은 대상이다. 교차곱을 두 사영으로 당긴 것의 컵곱으로 정하는 것은 이 항목과 같고, 838–847행은 교대형식의 쐐기곱을 교차곱과 대각사상으로 적는데 (6)의 (iii)과 같은 꼴이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.3 절, Definition 8.3.1, Theorem 8.3.1, Theorem 8.3.2, Theorem 8.3.3, p.174, Definition 8.3.2, p.175; 8.6 절, Theorem 8.6.2, pp.183–184"
    checked: original
    note: "컵곱의 식과 라이프니츠 규칙의 부호가 이 항목의 것과 같다. Theorem 8.3.1 은 (1)과 (2)의 코사슬에서의 등식을 적고 식에서 바로 증명할 수 있다고만 말한다. Theorem 8.3.2 와 Definition 8.3.2 는 (3)의 환이고, Theorem 8.3.3 은 (2)의 (iii)이며 증명도 같다. Theorem 8.6.2 는 (6)의 (iii)이다. 출처는 교차곱을 에일렌베르크–질버 사상으로 먼저 정하고 코사슬에서 같은 식을 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$, $q$, $r$, $n$은 정수이며 $X$, $X'$, $Y$, $Y'$은 위상공간이다. 코사슬, $d^p$, $H^p(X; R)$, 류 $[f]$, $f^\sharp$과 $f^*$는 [[singular-cohomology|특이 코호몰로지]]의 것이고 계수는 늘 $R$이다. 꼭짓점 $v_i$와 아핀 단체 $[w_0, \dots, w_p]$는 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이다. $R$-대수와 그 준동형, 열의 직합 $\bigoplus_{p \ge 0}$은 [[tensor-algebra|텐서 대수]]의 것이고, 쌍선형사상은 [[bilinear-map-of-modules|가군의 쌍선형사상]]의 것이다. $\pi_0(X)$와 $\kappa_X$는 [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 것이다.

**앞 면과 뒤 면.** $\sigma \in \operatorname{Sing}_n(X)$이고 $0 \le p \le n$이면 $\Delta^n$의 아핀 단체로
$$
\begin{aligned}
&\sigma_{\le p} = \sigma \circ [v_0, \dots, v_p], \\
&\sigma_{\ge p} = \sigma \circ [v_p, \dots, v_n]
\end{aligned}
$$
을 둔다. 앞의 것을 $\sigma$의 **앞 $p$-면**(front face), 뒤의 것을 $\sigma$의 **뒤 $(n - p)$-면**(back face)이라 한다.

**컵곱.** $p, q \ge 0$이고 $f \in C^p(X; R)$, $g \in C^q(X; R)$일 때, 모든 $\sigma \in \operatorname{Sing}_{p+q}(X)$에서
$$
\begin{aligned}
&(f \smile g)(\sigma) \\
&\quad = f(\sigma_{\le p})\, g(\sigma_{\ge p})
\end{aligned}
$$
인 코사슬 $f \smile g \in C^{p+q}(X; R)$를 $f$와 $g$의 **컵곱**(cup product)이라 한다. $p < 0$이거나 $q < 0$이면 $f \smile g = 0$으로 둔다. 모든 점에서 값이 $1$인 $0$-코사슬을 $1_X$로 쓴다. 코사이클 $f$, $g$의 류의 곱은 $[f] \smile [g] = [f \smile g]$로 정한다((1)).

**교차곱.** $\operatorname{pr}_1 : X \times Y \to X$와 $\operatorname{pr}_2 : X \times Y \to Y$가 사영일 때, $a \in H^p(X; R)$와 $b \in H^q(Y; R)$의 **교차곱**(cross product)을
$$
\begin{aligned}
&a \times b = \operatorname{pr}_1^*a \smile \operatorname{pr}_2^*b \\
&\quad \in H^{p+q}(X \times Y; R)
\end{aligned}
$$
로 정한다. 코사슬 $f \in C^p(X; R)$, $g \in C^q(Y; R)$에서도 $f \times g = \operatorname{pr}_1^\sharp f \smile \operatorname{pr}_2^\sharp g$로 쓴다. 점 $x$를 $(x, x)$로 보내는 함수를 $\operatorname{diag} : X \to X \times X$로 쓴다.

다음이 성립한다.

1. (라이프니츠 규칙) $f \in C^p(X; R)$, $g \in C^q(X; R)$이면
   $$
   \begin{aligned}
   &d^{p+q}(f \smile g) \\
   &\quad = d^pf \smile g + (-1)^p f \smile d^qg
   \end{aligned}
   $$
   이다. 따라서 코사이클의 컵곱은 코사이클이고, 코사이클과 코경계의 컵곱은 순서에 관계없이 코경계이며, $[f] \smile [g] = [f \smile g]$는 잘 정해진 쌍선형사상 $H^p(X; R) \times H^q(X; R) \to H^{p+q}(X; R)$이다.
2. (결합법칙, 단위원, 자연성) 다음 등식은 코사슬에서 이미 성립하고, 따라서 류에서도 성립한다.
   - (i) $(f \smile g) \smile k = f \smile (g \smile k)$이다.
   - (ii) $1_X$는 코사이클이고 $1_X \smile f = f = f \smile 1_X$이다. 류 $[1_X] \in H^0(X; R)$는 $1$로 쓴다.
   - (iii) $\varphi : X' \to X$가 연속이면 $\varphi^\sharp(f \smile g) = \varphi^\sharp f \smile \varphi^\sharp g$이고 $\varphi^\sharp 1_X = 1_{X'}$이다.
3. (코호몰로지 환) $X \ne \emptyset$이라 하자. 직합
   $$
   H^*(X; R) = \bigoplus_{p \ge 0} H^p(X; R)
   $$
   는 차수마다의 컵곱을 쌍선형으로 늘린 곱셈으로 $R$-대수이고, 단위원은 $1 \in H^0(X; R)$이다. 이것을 $X$의 **코호몰로지 환**(cohomology ring)이라 한다. $p$차 원소와 $q$차 원소의 곱은 $p + q$차 원소이다. $\varphi : X' \to X$가 연속이고 $X' \ne \emptyset$이면 $\varphi^*$는 차수를 지키는 $R$-대수 준동형 $H^*(X; R) \to H^*(X'; R)$이고, $\varphi$가 호모토피 동치사상이면 이것은 전단사이다.
4. ($0$차) 함수 $u : \pi_0(X) \to R$에 대응하는 $H^0(X; R)$의 원소를 $a_u$라 하면 $a_u \smile a_v = a_{uv}$이다. $uv$는 값마다의 곱이다. $a_u \in H^0(X; R)$와 코사이클 $f \in Z^p(X; R)$에 대하여 $a_u \smile [f]$와 $[f] \smile a_u$는 모두 $\sigma$에서의 값이 $u(\kappa_X(\sigma(v_0)))f(\sigma)$인 코사이클의 류이다. 특히 둘은 같다.
5. (서로소인 조각) $X$와 $X_1, \dots, X_m$이 특이 코호몰로지의 (7)의 것이고 $j_k : X_k \to X$가 포함함수이면, $a \smile b$의 $k$번째 성분은 $j_k^*a \smile j_k^*b$이다. 곧 그 항목의 동형사상으로 $H^*(X; R)$의 곱은 성분마다의 곱이 된다.
6. (교차곱) $a \in H^p(X; R)$, $b \in H^q(Y; R)$라 하자.
   - (i) $X \times Y$의 특이 단체를 $\sigma(s) = (\sigma'(s), \sigma''(s))$로 쓰면 $(f \times g)(\sigma) = f(\sigma'_{\le p})\,g(\sigma''_{\ge p})$이다.
   - (ii) $(a, b)$를 $a \times b$로 보내는 것은 쌍선형사상이고 $a \times 1 = \operatorname{pr}_1^*a$, $1 \times b = \operatorname{pr}_2^*b$이다.
   - (iii) $Y = X$이면 $a \smile b = \operatorname{diag}^*(a \times b)$이다.
   - (iv) $\varphi : X' \to X$와 $\psi : Y' \to Y$가 연속이고 $\varphi \times \psi$가 $(x, y)$를 $(\varphi(x), \psi(y))$로 보내는 함수이면 $(\varphi \times \psi)^*(a \times b) = \varphi^*a \times \psi^*b$이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$, $q$, $r$, $n$ integers and $X$, $X'$, $Y$, $Y'$ topological spaces. All cochains have coefficients in $R$.

**Front and back faces.** For $\sigma \in \operatorname{Sing}_n(X)$ and $0 \le p \le n$ put $\sigma_{\le p} = \sigma \circ [v_0, \dots, v_p]$, the **front $p$-face**, and $\sigma_{\ge p} = \sigma \circ [v_p, \dots, v_n]$, the **back $(n - p)$-face**.

**The cup product** of $f \in C^p(X; R)$ and $g \in C^q(X; R)$, $p, q \ge 0$, is the cochain $f \smile g \in C^{p+q}(X; R)$ with $(f \smile g)(\sigma) = f(\sigma_{\le p})\, g(\sigma_{\ge p})$; it is $0$ if $p < 0$ or $q < 0$. Let $1_X$ be the $0$-cochain with value $1$ at every point. For cocycles, $[f] \smile [g] = [f \smile g]$.

**The cross product** of $a \in H^p(X; R)$ and $b \in H^q(Y; R)$ is $a \times b = \operatorname{pr}_1^*a \smile \operatorname{pr}_2^*b \in H^{p+q}(X \times Y; R)$; for cochains, $f \times g = \operatorname{pr}_1^\sharp f \smile \operatorname{pr}_2^\sharp g$. The map $\operatorname{diag} : X \to X \times X$ sends $x$ to $(x, x)$.

The following hold.

1. (Leibniz rule) $d^{p+q}(f \smile g) = d^pf \smile g + (-1)^p f \smile d^qg$. Hence the product of cocycles is a cocycle, the product of a cocycle and a coboundary, in either order, is a coboundary, and $[f] \smile [g] = [f \smile g]$ is a well defined bilinear map $H^p(X; R) \times H^q(X; R) \to H^{p+q}(X; R)$.
2. (Associativity, unit, naturality) These hold for cochains, hence for classes.
   - (i) $(f \smile g) \smile k = f \smile (g \smile k)$.
   - (ii) $1_X$ is a cocycle and $1_X \smile f = f = f \smile 1_X$. Its class is written $1$.
   - (iii) For continuous $\varphi : X' \to X$, $\varphi^\sharp(f \smile g) = \varphi^\sharp f \smile \varphi^\sharp g$ and $\varphi^\sharp 1_X = 1_{X'}$.
3. (Cohomology ring) For $X \ne \emptyset$, $H^*(X; R) = \bigoplus_{p \ge 0} H^p(X; R)$ with the bilinear extension of the cup product is an $R$-algebra with identity $1 \in H^0(X; R)$, the **cohomology ring** of $X$; degrees add under multiplication. A continuous $\varphi : X' \to X$ with $X' \ne \emptyset$ induces a degree-preserving homomorphism of $R$-algebras, bijective if $\varphi$ is a homotopy equivalence.
4. (Degree $0$) If $a_u \in H^0(X; R)$ corresponds to $u : \pi_0(X) \to R$, then $a_u \smile a_v = a_{uv}$. For $f \in Z^p(X; R)$ both $a_u \smile [f]$ and $[f] \smile a_u$ are the class of the cocycle with value $u(\kappa_X(\sigma(v_0)))f(\sigma)$ at $\sigma$.
5. (Disjoint pieces) For $X_1, \dots, X_m$ as in item (7) of singular cohomology with inclusions $j_k$, the $k$-th component of $a \smile b$ is $j_k^*a \smile j_k^*b$.
6. (Cross product) Let $a \in H^p(X; R)$ and $b \in H^q(Y; R)$.
   - (i) For $\sigma = (\sigma', \sigma'')$, $(f \times g)(\sigma) = f(\sigma'_{\le p})\,g(\sigma''_{\ge p})$.
   - (ii) The cross product is bilinear, $a \times 1 = \operatorname{pr}_1^*a$ and $1 \times b = \operatorname{pr}_2^*b$.
   - (iii) If $Y = X$, then $a \smile b = \operatorname{diag}^*(a \times b)$.
   - (iv) $(\varphi \times \psi)^*(a \times b) = \varphi^*a \times \psi^*b$.
:::

## 직관

사슬에는 자연스러운 곱이 없지만 코사슬에는 있습니다. 두 자가 있으면 도형의 앞부분을 첫째 자로, 뒷부분을 둘째 자로 재고 두 수를 곱하면 되기 때문입니다. 차수가 $p$와 $q$이면 $(p+q)$-단체의 꼭짓점 $v_0, \dots, v_{p+q}$를 $v_p$에서 나누고, $v_p$는 두 쪽이 함께 씁니다.

꼭짓점의 순서를 쓰므로 이 곱은 코사슬에서 교환법칙을 따르지 않습니다. 그래도 라이프니츠 규칙은 정확히 성립합니다. 코경계를 취하며 앞쪽 꼭짓점을 빼면 첫째 인자의 코경계가, 뒤쪽 꼭짓점을 빼면 둘째 인자의 코경계가 나오고, 나누는 자리에서 하나씩 더 생긴 항은 서로 지워집니다.

이 곱이 호몰로지에 없는 정보를 줍니다. 가군만 보면 같은 두 공간이라도 곱이 다르면 호모토피 동치가 아닙니다. 대각사상 $\operatorname{diag}$이 이 정보의 원천입니다. (6)의 (iii)에서 보듯이 컵곱은 두 공간에서 따로 잰 것을 곱공간에서 곱하는 교차곱을 대각선 위로 당긴 것이고, 공간마다 대각선이 놓인 모양이 다릅니다. 비가환 대수에서 말하는 [[crossed-product-algebra|교차곱 대수]]나 공간 벡터의 외적과는 이름이나 기호만 비슷합니다.

## 성질의 증명

:::proof
$\sigma$의 꼭짓점 번호만 적어 아핀 단체와의 합성을 줄여 쓰자. 곧 $\sigma \circ [v_{i_0}, \dots, v_{i_k}]$를 $\sigma[i_0, \dots, i_k]$로 쓴다. 아핀 단체와 아핀 단체의 합성은 꼭짓점의 상이 정하는 아핀 단체이므로, $\sigma[i_0, \dots, i_k]$의 앞 면과 뒤 면, 면 사상과의 합성은 번호의 열에서 그 자리를 고르거나 빼는 것이다.

**(1).** $p < 0$이거나 $q < 0$이면 양쪽이 모두 $0$이다. 예컨대 $p = -1$이면 $f = 0$이므로 $d^pf = 0$이다. $p, q \ge 0$이고 $n = p + q + 1$, $\sigma \in \operatorname{Sing}_n(X)$라 하자. $(f \smile g)(\sigma[0, \dots, \widehat{i}, \dots, n])$은 $i \le p$이면
$$
\begin{aligned}
&f(\sigma[0, \dots, \widehat{i}, \dots, p+1]) \\
&\quad \cdot g(\sigma[p+1, \dots, n]),
\end{aligned}
$$
$i \ge p + 1$이면
$$
f(\sigma[0, \dots, p])\,g(\sigma[p, \dots, \widehat{i}, \dots, n])
$$
이다. 한편
$$
\begin{aligned}
&(d^pf \smile g)(\sigma) = \sum_{i=0}^{p+1} (-1)^i \\
&\quad f(\sigma[0, \dots, \widehat{i}, \dots, p+1]) \\
&\quad \cdot g(\sigma[p+1, \dots, n])
\end{aligned}
$$
이고, 뒤 면 $\sigma[p, \dots, n]$에서 $v_i$는 $i - p$번째 꼭짓점이므로
$$
\begin{aligned}
&(-1)^p(f \smile d^qg)(\sigma) = \sum_{i=p}^{n} (-1)^i \\
&\quad f(\sigma[0, \dots, p]) \\
&\quad \cdot g(\sigma[p, \dots, \widehat{i}, \dots, n])
\end{aligned}
$$
이다. 첫째 합의 $i = p + 1$인 항은
$$
\begin{aligned}
&(-1)^{p+1}f(\sigma[0, \dots, p]) \\
&\quad \cdot g(\sigma[p+1, \dots, n]),
\end{aligned}
$$
둘째 합의 $i = p$인 항은 여기에 $-1$을 곱한 것이므로 두 항은 지워진다. 남은 항의 합은 $\sum_{i=0}^{n}(-1)^i(f \smile g)(\sigma[0, \dots, \widehat{i}, \dots, n])$, 곧 $d^{p+q}(f \smile g)(\sigma)$이다.

컵곱은 코사슬에서 쌍선형이다. $f$와 $g$가 코사이클이면 $d^{p+q}(f \smile g) = 0$이다. $f$, $g$가 코사이클이고 $k \in C^{p-1}(X; R)$, $l \in C^{q-1}(X; R)$이면 $d^{p-1}k \smile g = d^{p+q-1}(k \smile g)$이고 $f \smile d^{q-1}l = (-1)^pd^{p+q-1}(f \smile l)$이다. 그러므로 류의 곱은 대표를 어느 것으로 잡아도 같다.

**(2).** 차수 가운데 음수가 있으면 모두 $0$이다. (i) $k \in C^r(X; R)$이고 $n = p + q + r$이면 양쪽의 $\sigma$에서의 값은 모두
$$
\begin{aligned}
&f(\sigma[0, \dots, p])\,g(\sigma[p, \dots, p+q]) \\
&\quad \cdot k(\sigma[p+q, \dots, n])
\end{aligned}
$$
이다. (ii) $(d^01_X)(\sigma) = 1 - 1 = 0$이다. $\sigma_{\ge 0} = \sigma$이고 $\sigma_{\le p} = \sigma$($\sigma$의 차원이 $p$일 때)이므로 둘째 등식이 나온다. (iii) $(\varphi \circ \sigma)_{\le p} = \varphi \circ \sigma_{\le p}$이고 뒤 면에서도 그렇다.

**(3).** $s, t \in H^*(X; R)$의 곱을 $n$차 성분이 $\sum_{p=0}^{n} s_p \smile t_{n-p}$인 원소로 정한다. $s$와 $t$의 $0$이 아닌 성분이 유한 개이므로 곱도 그렇다. (1)에 의해 이 곱은 쌍선형이고, (2)에 의해 결합적이며(세 원소의 곱의 $n$차 성분은 양쪽 모두 $p + q + r = n$인 $s_p \smile t_q \smile u_r$의 합이다) $1$이 단위원이다. 텐서 대수의 (1)의 (ii)에 의해 $R$-대수이다. $X \ne \emptyset$이므로 (4)에서 $u = 1$과 $u = 0$이 주는 원소는 다르다. 곧 $1 \ne 0$이다. $\varphi^*$는 (2)의 (iii)에 의해 곱과 $1$을 보존하는 $R$-준동형이므로 텐서 대수의 (1)의 (iii)을 쓴다. 전단사라는 것은 특이 코호몰로지의 (3)이다.

**(4).** $a_u$는 점 $x$에서의 값이 $u(\kappa_X(x))$인 코사이클의 류이다. 이것을 $f_u$라 하면 $(f_u \smile f)(\sigma) = u(\kappa_X(\sigma(v_0)))f(\sigma)$이고 $(f \smile f_u)(\sigma) = f(\sigma)\,u(\kappa_X(\sigma(v_p)))$이다. $\sigma(v_0)$과 $\sigma(v_p)$는 $\sigma$의 상 안의 경로로 이어지므로 같은 경로 성분에 들고 두 코사슬은 같다. $p = 0$이고 $f = f_v$이면 값은 $u(\kappa_X(x))v(\kappa_X(x))$이다.

**(5).** (2)의 (iii)을 $j_k$에 쓴다.

**(6).** (i) $\operatorname{pr}_1 \circ \sigma = \sigma'$, $\operatorname{pr}_2 \circ \sigma = \sigma''$이고 앞 면과 뒤 면은 합성과 맞바뀐다. (ii) (1)의 쌍선형성과, $\operatorname{pr}_2^*1 = 1$, $\operatorname{pr}_1^*1 = 1$이다. (iii) $\operatorname{pr}_1 \circ \operatorname{diag}$과 $\operatorname{pr}_2 \circ \operatorname{diag}$은 항등함수이므로 (2)의 (iii)에 의해 $\operatorname{diag}^*(\operatorname{pr}_1^*a \smile \operatorname{pr}_2^*b) = a \smile b$이다. (iv) $\operatorname{pr}_1 \circ (\varphi \times \psi) = \varphi \circ \operatorname{pr}_1$이고 $\operatorname{pr}_2 \circ (\varphi \times \psi) = \psi \circ \operatorname{pr}_2$이므로 역시 (2)의 (iii)이다.
:::

## 예시와 반례

:::example[원환면에서 0이 아닌 컵곱]
$R = \mathbb{R}$이고 $X = \mathbb{T} \times \mathbb{T}$라 합시다. $w \in Z^1(\mathbb{T}; \mathbb{R})$를 [[singular-cohomology|특이 코호몰로지]]의 첫 예시에서처럼 단체를 $\mathbb{R}$로 들어올려 끝점의 차를 재는 코사이클이라 하고 $\alpha = \operatorname{pr}_1^\sharp w$, $\beta = \operatorname{pr}_2^\sharp w$로 둡니다. $\pi(s, t) = (\exp(2\pi i s), \exp(2\pi i t))$이고
$$
\begin{aligned}
&\tau_1 = \pi \circ [(0,0), (1,0), (1,1)], \\
&\tau_2 = \pi \circ [(0,0), (0,1), (1,1)]
\end{aligned}
$$
이라 합시다. 정사각형을 대각선으로 나눈 두 삼각형입니다. $\pi$는 마주 보는 두 변을 같은 경로로 보내므로 $c = \tau_1 - \tau_2$는 순환입니다. $\tau_1$의 앞 $1$-면은 첫째 좌표만 $1$만큼, 뒤 $1$-면은 둘째 좌표만 $1$만큼 늘고 $\tau_2$에서는 그 반대이므로
$$
\begin{aligned}
&(\alpha \smile \beta)(\tau_1) = 1 \cdot 1 = 1, \\
&(\alpha \smile \beta)(\tau_2) = 0 \cdot 0 = 0
\end{aligned}
$$
입니다. 그러므로 $\langle [\alpha] \smile [\beta], [c] \rangle = 1$이고 $[\alpha] \smile [\beta] = [w] \times [w] \ne 0$입니다. 순서를 바꾸면 $(\beta \smile \alpha)(\tau_1) = 0$, $(\beta \smile \alpha)(\tau_2) = 1$이므로 값이 $-1$입니다.
:::

:::counterexample[코사슬에서는 교환되지 않는다]
$X = [0, 1]$에서 $f \in C^0(X; \mathbb{Z})$를 $f(0) = 1$, 나머지 점에서 $0$인 코사슬, $g \in C^1(X; \mathbb{Z})$를 모든 단체에서 값이 $1$인 코사슬이라 합시다. $\gamma(s) = s$이면 $(f \smile g)(\hat\gamma) = f(0) = 1$이지만 $(g \smile f)(\hat\gamma) = f(1) = 0$입니다. $f$는 코사이클이 아니므로 이것은 (4)와 어긋나지 않습니다.
:::

:::counterexample[연속함수에서 오지 않는 준동형]
차수를 지키는 $R$-준동형이 모두 연속함수에서 오는 것은 아닙니다. 첫 예시의 $X$에서 $H^2(X; \mathbb{R})$의 모든 원소를 두 배로 보내고 다른 차수에서는 항등함수인 $H^*(X; \mathbb{R}) \to H^*(X; \mathbb{R})$를 $\theta$라 합시다. $\theta$가 연속함수 $X \to X$의 유도 준동형이면 곱을 보존하므로 $\theta([\alpha] \smile [\beta]) = \theta([\alpha]) \smile \theta([\beta]) = [\alpha] \smile [\beta]$여야 합니다. 그런데 왼쪽은 $2\,[\alpha] \smile [\beta]$이고 $[\alpha] \smile [\beta] \ne 0$이므로 그럴 수 없습니다. 가군만 보아서는 이런 $\theta$를 가려낼 수 없습니다.
:::

## 확인 질문

:::check[1차 코사이클 둘의 곱]
$f, g \in Z^1(X; R)$이고 $\tau$가 $2$-단체이면 $(f \smile g)(\tau)$는 무엇입니까?

---

변 $v_0v_1$에서의 $f$의 값과 변 $v_1v_2$에서의 $g$의 값의 곱입니다. 변 $v_0v_2$는 쓰이지 않습니다.
:::

:::check[축약가능한 공간의 환]
$X$가 축약가능하면 $H^*(X; R)$는 어떤 $R$-대수입니까?

---

$R$ 자신입니다. 양수 차수는 영가군이고 $H^0(X; R)$는 상수함수 전체이며, (4)에 의해 상수함수의 컵곱은 값의 곱입니다.
:::
