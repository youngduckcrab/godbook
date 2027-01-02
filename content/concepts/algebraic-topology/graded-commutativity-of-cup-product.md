---
title: 컵곱의 등급 교환성
title_en: Graded Commutativity of the Cup Product
aliases: [등급 교환성, 등급 교환법칙, 컵곱의 교환법칙, 교차곱의 자리 바꿈, 홀수 차 류의 제곱, graded commutativity, anticommutativity of the cup product, skew-commutativity]
kind: theorem
field: algebraic-topology
msc: ["55N45"]
level: grad
summary: "p차 류와 q차 류의 컵곱은 순서를 바꾸면 (−1)^{pq}배가 됨을 증명한다. 두 코사슬의 컵곱의 차를 식으로 정한 코사슬의 코경계로 적고, 부분집합에서 사라지는 코사슬과 교차곱에서도 같은 부호를 얻는다. 홀수 차 류의 제곱에 관해 계수에 따라 말할 수 있는 것을 가르고, 교차곱을 호몰로지의 교차곱에서 평가하면 두 평가의 곱임을 보인다."
requires: [module, integers-modulo-n, tensor-product-of-modules, singular-simplex-and-chain-complex, continuous-logarithm, exponential-covering-of-circle, orbit-space-examples, lifting-criterion, contractible-space, locally-path-connected-space, tensor-product-of-chain-complexes, shuffle-and-alexander-whitney-maps, eilenberg-zilber-theorem, kunneth-theorem-for-spaces, singular-cohomology, exact-sequences-in-singular-cohomology, cup-product]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "28 Products in cohomology, p. 83; 29 Cup product, continued, pp. 83–85 (Proposition 29.2); 30절, p. 88; 31 A plethora of products, Lemma 31.2, p. 91"
    checked: original
    note: "28절 끝은 (2)의 등식을 적고 비순환 모형으로 보이는 일을 숙제로 둔다. 84쪽은 두 공간의 자리를 바꾸는 사상과 알렉산더–휘트니 사상이 이루는 그림이 자연스러운 사슬 호모토피를 빼고 맞으면 된다고 적는다. 이 항목의 (1)은 그 호모토피를 식으로 쓴다. Proposition 29.2 는 (3)의 (ii)와 같은 내용이고, 출처는 대각사상을 나누어 증명한다. Lemma 31.2 는 (6)에서 차수가 맞는 경우이다. 출처의 코사슬 교차곱에는 부호가 붙어 있어 그 등식에도 부호가 있고, 이 항목의 교차곱에서는 부호가 없다. 88쪽은 법 2 계수에서 ℝP² 의 교차형식이 0이 아니라고 적는데, 이것은 (5)의 (iii)의 ℝP² 에 관한 말과 같은 대상이다."
  - ref: chen-napkin
    loc: "Application of cohomology 장, Cup products 절, tex/homology/cup-product.tex:371–377, 원환면의 예 tex/homology/cup-product.tex:394–408, 실사영공간의 예 tex/homology/cup-product.tex:430–492"
    checked: original
    note: "출처는 (2)의 등식을 명제로 적고 증명은 다른 책을 가리킨다. 부호를 붙여 교환되는 환을 anticommutative 라 부른다. 실사영공간의 예는 법 2 계수에서 1과 −1이 같으므로 부호가 보이지 않는다고 적으며, 이것은 (5)의 (iii)의 첫 문장과 같은 내용이다. 이어서 ℝP² 의 1차 류의 제곱이 0이 아님을 정사각형 그림으로 설명하는 것은 (5)의 (iii)의 ℝP² 에 관한 말과 겹친다. 원환면의 예는 정수 계수에서 두 1차 생성원의 곱이 순서를 바꾸면 부호가 바뀐다고 적으며 반례 '등급을 잊은 교환법칙'과 같은 대상이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.6 절, Theorem 8.6.1, p.183, Theorem 8.6.3, Theorem 8.6.4, p.184"
    checked: original
    note: "Theorem 8.6.3 은 (2)이고, 교차곱의 자리 바꿈 등식(Theorem 8.6.1 의 1)을 대각사상으로 당겨 얻는다. 그 자리 바꿈 등식은 (3)의 (i), Theorem 8.6.4 는 (3)의 (ii)와 같으며 출처는 두 가지를 증명 없이 적는다. 이 항목은 순서를 바꾸어 (1)의 코사슬 등식에서 (2)를 먼저 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$, $q$, $p'$, $q'$은 정수이며 $X$, $X'$, $Y$는 위상공간이다. 정수 $m$이 짝수이면 $(-1)^m = 1$, 홀수이면 $(-1)^m = -1$이다. 코사슬, $d^p$, $H^p(X; R)$, 류 $[f]$, $f^\sharp$과 $f^*$, 평가 $\langle a, \xi \rangle$는 [[singular-cohomology|특이 코호몰로지]]의 것이고, 계수는 따로 적지 않으면 $R$이다. 컵곱, 교차곱, 사영 $\operatorname{pr}_1$, $\operatorname{pr}_2$와 $\operatorname{diag}$은 [[cup-product|컵곱과 코호몰로지 환]]의 것이고, 집합족에서 사라지는 코사슬의 $C^p(X, \{A, B\}; R)$와 $H^p(X, \{A, B\}; R)$, 집합족이 제 합집합을 내부로 덮는다는 말은 [[exact-sequences-in-singular-cohomology|코호몰로지의 완전열과 절제]]의 것이다. $(x, y)$를 $(y, x)$로 보내는 $\operatorname{sw} : X \times Y \to Y \times X$는 [[shuffle-and-alexander-whitney-maps|섞기 사상과 알렉산더–휘트니 사상]]의 것이고, 호몰로지 교차곱 $\xi \times \eta$는 [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 것이다. $C(X; R)$와 아핀 단체 $[v_i, v_j]$는 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것, $\mathbb{Z}_2$는 [[integers-modulo-n|법 n의 정수]]의 것이고, 실사영평면 $\mathbb{R}\mathrm{P}^2$는 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (3)의 것이다.

**교환을 재는 코사슬.** $\varphi \in C^q(Y; R)$, $\psi \in C^p(X; R)$일 때, $y \otimes x$에서의 값이 $y \in C_q(Y; R)$, $x \in C_p(X; R)$이면 $\varphi(y)\psi(x)$이고 나머지 성분에서는 $0$인 $R$-준동형을
$$
\begin{aligned}
&\varphi \boxtimes \psi : \\
&\ (C(Y; R) \otimes_R C(X; R))_{p+q} \to R
\end{aligned}
$$
로 쓴다. 두 공간의 자리를 바꾸어도 같은 기호를 쓴다. 텐서곱은 [[tensor-product-of-chain-complexes|사슬 복합체의 텐서곱]]의 것이다. [[eilenberg-zilber-theorem|에일렌베르크–질버 정리]]의 (5)에서 두 공간을 모두 $X$로 둔 $J$로, $f \in C^p(X; R)$와 $g \in C^q(X; R)$에 대하여
$$
\begin{aligned}
&Q(f, g) = (g \boxtimes f) \circ J \circ \operatorname{diag}_\sharp \\
&\quad \in C^{p+q-1}(X; R)
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (코사슬에서의 등식) $f \in C^p(X; R)$, $g \in C^q(X; R)$이면
   $$
   \begin{aligned}
   &g \smile f - (-1)^{pq} f \smile g \\
   &\quad = d^{p+q-1}Q(f, g) + Q(f, d^qg) \\
   &\qquad + (-1)^q Q(d^pf, g)
   \end{aligned}
   $$
   이다. $Q(f, g)$는 $f$와 $g$에 대하여 쌍선형이고, $\varphi : X' \to X$가 연속이면 $\varphi^\sharp Q(f, g) = Q(\varphi^\sharp f, \varphi^\sharp g)$이다. $A, B \subseteq X$이고 $f \in C^p(X, A; R)$, $g \in C^q(X, B; R)$이면 $Q(f, g) \in C^{p+q-1}(X, \{A, B\}; R)$이다.
2. (등급 교환성) $a \in H^p(X; R)$, $b \in H^q(X; R)$이면
   $$
   a \smile b = (-1)^{pq}\, b \smile a
   $$
   이다. 곧 $p$와 $q$ 가운데 하나라도 짝수이면 $a \smile b = b \smile a$이고, 둘 다 홀수이면 $a \smile b = -b \smile a$이다.
3. (교차곱) $a \in H^p(X; R)$, $b \in H^q(Y; R)$라 하자.
   - (i) $\operatorname{sw}^*(b \times a) = (-1)^{pq}\, a \times b$이다.
   - (ii) $a' \in H^{p'}(X; R)$, $b' \in H^{q'}(Y; R)$이면
     $$
     \begin{aligned}
     &(a \times b) \smile (a' \times b') \\
     &\quad = (-1)^{qp'} \\
     &\qquad (a \smile a') \times (b \smile b')
     \end{aligned}
     $$
     이다.
4. (부분집합에서 사라지는 코사슬) $A, B \subseteq X$이고 $f \in Z^p(X, A; R)$, $g \in Z^q(X, B; R)$이면 $f \smile g$와 $g \smile f$는 $C^{p+q}(X, \{A, B\}; R)$의 코사이클이고, $H^{p+q}(X, \{A, B\}; R)$에서
   $$
   [f \smile g] = (-1)^{pq} [g \smile f]
   $$
   이다. $\{A, B\}$가 제 합집합을 내부로 덮으면 두 류에 대응하는 $H^{p+q}(X, A \cup B; R)$의 원소 사이에서도 같은 등식이 성립한다. $B = \emptyset$이면 이것은 $H^{p+q}(X, A; R)$의 등식이다.
5. (홀수 차 류의 제곱) $p$가 홀수이고 $a \in H^p(X; R)$라 하자.
   - (i) $2(a \smile a) = 0$이다.
   - (ii) $2x = 0$인 $x \in H^{2p}(X; R)$가 $0$뿐이면 $a \smile a = 0$이다. $2 = 1 + 1$이 $R$의 가역원이면 이 조건은 늘 성립한다.
   - (iii) $R$에서 $2 = 0$이면 모든 차수에서 $a \smile b = b \smile a$이고, (i)은 모든 류에서 성립하는 등식이다. 이때 $a \smile a$는 $0$이 아닐 수 있다. 실제로 $R = \mathbb{Z}_2$일 때 $a \in H^1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$로서 $a \smile a \ne 0$인 것이 있다.
   - (iv) $R = \mathbb{Z}$이고 $p = 1$이면 $H^2(X; \mathbb{Z})$에 상관없이 $a \smile a = 0$이다.
6. (교차곱의 평가) $a \in H^p(X; R)$, $b \in H^q(Y; R)$이고 $m, n \ge 0$은 $m + n = p + q$인 정수이며 $\xi \in H_m(X; R)$, $\eta \in H_n(Y; R)$라 하자. $m = p$이면
   $$
   \langle a \times b, \xi \times \eta \rangle = \langle a, \xi \rangle \langle b, \eta \rangle
   $$
   이고, $m \ne p$이면 $\langle a \times b, \xi \times \eta \rangle = 0$이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$, $q$, $p'$, $q'$ integers and $X$, $X'$, $Y$ topological spaces. We put $(-1)^m = 1$ for an even integer $m$ and $(-1)^m = -1$ for an odd one. Cochains, $d^p$, $H^p(X; R)$, classes $[f]$, $f^\sharp$, $f^*$ and the evaluation $\langle a, \xi \rangle$ are those of singular cohomology, with coefficients in $R$ unless stated otherwise. The cup product, the cross product, the projections $\operatorname{pr}_1$, $\operatorname{pr}_2$ and $\operatorname{diag}$ are those of the cup product, and $C^p(X, \{A, B\}; R)$ and $H^p(X, \{A, B\}; R)$ for cochains vanishing on a family, together with the phrase that a family covers its union by interiors, are those of the exact sequences in singular cohomology. The map $\operatorname{sw} : X \times Y \to Y \times X$ sending $(x, y)$ to $(y, x)$ is that of the shuffle and Alexander–Whitney maps, and $\xi \times \eta$ is the homology cross product of the Künneth theorem for product spaces. The chain complex $C(X; R)$ and the affine simplices $[v_i, v_j]$ are those of the singular chain complex, $\mathbb{Z}_2$ is the ring of integers modulo $2$, and the real projective plane $\mathbb{R}\mathrm{P}^2$ is that of item (3) of the examples of coverings from actions.

**A cochain measuring commutation.** For $\varphi \in C^q(Y; R)$ and $\psi \in C^p(X; R)$ let
$$
\begin{aligned}
&\varphi \boxtimes \psi : \\
&\ (C(Y; R) \otimes_R C(X; R))_{p+q} \to R
\end{aligned}
$$
be the $R$-homomorphism whose value at $y \otimes x$ is $\varphi(y)\psi(x)$ for $y \in C_q(Y; R)$, $x \in C_p(X; R)$, and which is $0$ on the other components. The same symbol is used with the roles of the two spaces exchanged. The tensor product is that of chain complexes. With $J$ from item (5) of the Eilenberg–Zilber theorem, both spaces being $X$, put
$$
\begin{aligned}
&Q(f, g) = (g \boxtimes f) \circ J \circ \operatorname{diag}_\sharp \\
&\quad \in C^{p+q-1}(X; R)
\end{aligned}
$$
for $f \in C^p(X; R)$ and $g \in C^q(X; R)$.

The following hold.

1. (Identity for cochains) If $f \in C^p(X; R)$ and $g \in C^q(X; R)$, then
   $$
   \begin{aligned}
   &g \smile f - (-1)^{pq} f \smile g \\
   &\quad = d^{p+q-1}Q(f, g) + Q(f, d^qg) \\
   &\qquad + (-1)^q Q(d^pf, g).
   \end{aligned}
   $$
   $Q(f, g)$ is bilinear in $f$ and $g$, and $\varphi^\sharp Q(f, g) = Q(\varphi^\sharp f, \varphi^\sharp g)$ for continuous $\varphi : X' \to X$. If $A, B \subseteq X$, $f \in C^p(X, A; R)$ and $g \in C^q(X, B; R)$, then $Q(f, g) \in C^{p+q-1}(X, \{A, B\}; R)$.
2. (Graded commutativity) If $a \in H^p(X; R)$ and $b \in H^q(X; R)$, then
   $$
   a \smile b = (-1)^{pq}\, b \smile a.
   $$
   That is, $a \smile b = b \smile a$ if at least one of $p$, $q$ is even, and $a \smile b = -b \smile a$ if both are odd.
3. (Cross product) Let $a \in H^p(X; R)$ and $b \in H^q(Y; R)$.
   - (i) $\operatorname{sw}^*(b \times a) = (-1)^{pq}\, a \times b$.
   - (ii) If $a' \in H^{p'}(X; R)$ and $b' \in H^{q'}(Y; R)$, then
     $$
     \begin{aligned}
     &(a \times b) \smile (a' \times b') \\
     &\quad = (-1)^{qp'} \\
     &\qquad (a \smile a') \times (b \smile b').
     \end{aligned}
     $$
4. (Cochains vanishing on subsets) If $A, B \subseteq X$, $f \in Z^p(X, A; R)$ and $g \in Z^q(X, B; R)$, then $f \smile g$ and $g \smile f$ are cocycles of $C^{p+q}(X, \{A, B\}; R)$, and in $H^{p+q}(X, \{A, B\}; R)$
   $$
   [f \smile g] = (-1)^{pq} [g \smile f].
   $$
   If $\{A, B\}$ covers its union by interiors, the same equation holds between the elements of $H^{p+q}(X, A \cup B; R)$ corresponding to the two classes. If $B = \emptyset$, this is an equation in $H^{p+q}(X, A; R)$.
5. (Squares of classes of odd degree) Let $p$ be odd and $a \in H^p(X; R)$.
   - (i) $2(a \smile a) = 0$.
   - (ii) If $0$ is the only $x \in H^{2p}(X; R)$ with $2x = 0$, then $a \smile a = 0$. This condition always holds if $2 = 1 + 1$ is a unit of $R$.
   - (iii) If $2 = 0$ in $R$, then $a \smile b = b \smile a$ in all degrees, and the equation in (i) holds for every class. In this case $a \smile a$ can be nonzero: for $R = \mathbb{Z}_2$ there is $a \in H^1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$ with $a \smile a \ne 0$.
   - (iv) If $R = \mathbb{Z}$ and $p = 1$, then $a \smile a = 0$, whatever $H^2(X; \mathbb{Z})$ is.
6. (Evaluating a cross product) Let $a \in H^p(X; R)$, $b \in H^q(Y; R)$, let $m, n \ge 0$ be integers with $m + n = p + q$, and let $\xi \in H_m(X; R)$, $\eta \in H_n(Y; R)$. If $m = p$, then
   $$
   \langle a \times b, \xi \times \eta \rangle = \langle a, \xi \rangle \langle b, \eta \rangle,
   $$
   and if $m \ne p$, then $\langle a \times b, \xi \times \eta \rangle = 0$.
:::

## 직관

컵곱 $f \smile g$는 단체의 앞 면을 $f$로, 뒤 면을 $g$로 잽니다. 순서를 바꾸면 앞 면을 $g$로 재게 되므로, 같은 단체에서 두 값은 대개 아무 관계가 없습니다. 그런데 류로 내려가면 부호만 남습니다. 류는 코경계만큼의 차이를 잊고, 두 값의 어긋남이 바로 코경계로 모이기 때문입니다.

부호는 어디서 올까요? 원환면의 정사각형을 생각해 봅시다. 가로를 재고 세로를 재는 것과 세로를 재고 가로를 재는 것은 같은 넓이를 반대 방향으로 재는 일입니다. 방향이 $p$개인 것과 $q$개인 것의 자리를 통째로 바꾸려면 이웃한 두 방향을 $pq$번 바꾸어야 하고, 한 번 바꿀 때마다 부호가 뒤집힙니다. 사슬 복합체의 텐서곱에서 자리를 바꿀 때 붙는 $(-1)^{pq}$가 바로 이것입니다.

증명은 이 생각을 사슬에서 옮깁니다. 곱공간에서 두 성분을 바꾼 뒤 앞 면과 뒤 면으로 나누는 것과, 먼저 나누고 텐서곱의 자리를 바꾸는 것은 사슬 사상으로는 다르지만, 그 차를 메우는 사슬 호모토피 $J$가 식으로 있습니다. 대각사상과 합성하면 $J$는 코사슬 $Q(f, g)$가 됩니다. (1)은 교환법칙이 어긋나는 정도를 $Q$로 정확히 적은 것입니다.

홀수 차 류 $a$에서는 $a \smile a = -a \smile a$입니다. 여기서 나오는 것은 $2(a \smile a) = 0$까지입니다. $H^{2p}(X; R)$에서 $2x = 0$인 원소가 $0$뿐이면 $a \smile a = 0$이라고 말할 수 있지만, 그렇지 않으면 다른 까닭이 있어야 합니다. (5)의 (iv)가 정수 계수의 $1$차 류에서 그런 까닭을 줍니다. 이 점에서 컵곱은 [[exterior-algebra|외대수]]와 다릅니다. 외대수에서는 $1$차 원소의 제곱이 $0$이라는 것을 처음부터 넣어 두지만, 법 $2$ 계수의 코호몰로지에서는 (5)의 (iii)처럼 $1$차 류의 제곱이 살아남을 수 있습니다.

(6)은 교차곱이 이름대로 곱이라는 말입니다. $X$에서 잰 값과 $Y$에서 잰 값을 곱하면 곱공간에서 잰 값입니다. 코호몰로지의 교차곱은 단체를 앞뒤로 나누어 만들고 호몰로지의 교차곱은 단체의 곱을 잘게 나누어 만드는데, 두 방법이 류에서는 서로 역이어서 이 식이 나옵니다.

## 증명

:::idea
$f \smile g$는 대각사상으로 민 단체를 알렉산더–휘트니 사상으로 나눈 뒤 $f \boxtimes g$로 잰 값이다. 에일렌베르크–질버 정리의 (5)의 등식에 오른쪽에서 $\operatorname{diag}_\sharp$을, 왼쪽에서 $g \boxtimes f$를 합성하면 (1)이 나온다.
:::

:::hint
$\operatorname{sw} {} \circ \operatorname{diag} = \operatorname{diag}$이다. $(g \boxtimes f) \circ c$는 $f \boxtimes g$의 몇 배인가?
:::

:::hint
(5)의 (iv)에서는 정수 $n$마다 $\frac{1}{2}n(n-1)$이 정수라는 것을 써서, 코경계가 $-f \smile f$인 $1$-코사슬을 적는다.
:::

:::proof
$C(X; R)$를 $C(X)$로, $\otimes_R$를 $\otimes$로 줄인다. $\operatorname{AW}$, $\operatorname{EZ}$는 섞기 사상과 알렉산더–휘트니 사상의 것이고, 자리 바꿈 $c$는 사슬 복합체의 텐서곱의 (3)의 것이다.

**준비.** $(y, x)$를 $\varphi(y)\psi(x)$로 보내는 것은 $C_q(Y) \times C_p(X)$에서 쌍선형이므로 [[tensor-product-of-modules|가군의 텐서곱]]의 (4)에 의해 $\varphi \boxtimes \psi$가 정확히 하나 정해지고, 이것은 $\varphi$와 $\psi$에 대하여 쌍선형이다. $p < 0$이거나 $q < 0$이면 $0$이다. 다음 셋을 쓴다.

(가) $\varphi \in C^q(Y; R)$, $\psi \in C^p(X; R)$이면 차수 $p + q + 1$에서
$$
\begin{aligned}
&(\varphi \boxtimes \psi) \circ \partial \\
&\quad = d^q\varphi \boxtimes \psi + (-1)^q \varphi \boxtimes d^p\psi
\end{aligned}
$$
이다. $y \in C_j(Y)$, $x \in C_k(X)$, $j + k = p + q + 1$이면 $\partial(y \otimes x) = \partial y \otimes x + (-1)^j y \otimes \partial x$이다. $(j, k) = (q + 1, p)$이면 첫 항만 값을 가지며 그 값은 $\varphi(\partial y)\psi(x)$이고, $(j, k) = (q, p + 1)$이면 둘째 항만 값을 가지며 그 값은 $(-1)^q\varphi(y)\psi(\partial x)$이다. 다른 $(j, k)$에서는 양쪽이 모두 $0$이다.

(나) $f \in C^p(X; R)$, $g \in C^q(Y; R)$이면 코사슬의 교차곱은 $f \times g = (f \boxtimes g) \circ \operatorname{AW}_{X,Y}$이다. 단체 $\sigma(s) = (\sigma'(s), \sigma''(s))$에서 오른쪽의 값은 $\operatorname{AW}(\sigma)$의 $p$번째 성분에서만 나오고 $f(\sigma'_{\le p})g(\sigma''_{\ge p})$이다. 이것은 컵곱과 코호몰로지 환의 (6)의 (i)이다. $Y = X$이면 그 식에 의해 $f \smile g = (f \boxtimes g) \circ \operatorname{AW}_{X,X} {} \circ \operatorname{diag}_\sharp$이다.

(다) $f \in C^p(X; R)$, $g \in C^q(Y; R)$이면
$$
(g \boxtimes f) \circ c_{C(X),C(Y)} = (-1)^{pq} f \boxtimes g
$$
이다. $x \in C_k(X)$, $y \in C_j(Y)$에서 $c(x \otimes y) = (-1)^{kj} y \otimes x$이므로, $(k, j) = (p, q)$이면 양쪽은 $(-1)^{pq}f(x)g(y)$이고 다른 경우에는 양쪽이 $0$이다.

**(1).** 에일렌베르크–질버 정리의 (5)에 의해 $C(X \times X)$에서 $C(X) \otimes C(X)$로의 준동형으로서
$$
\partial J + J\partial = \operatorname{AW} {} \circ \operatorname{sw}_\sharp {} - c \circ \operatorname{AW}
$$
이다. 오른쪽에서 사슬 사상 $\operatorname{diag}_\sharp$을, 왼쪽에서 $g \boxtimes f$를 합성하자. $\operatorname{sw} {} \circ \operatorname{diag} = \operatorname{diag}$이므로 (나)와 (다)에 의해 오른쪽은 $g \smile f - (-1)^{pq} f \smile g$가 된다. 왼쪽의 첫 항은 (가)에 의해
$$
\begin{aligned}
&(d^qg \boxtimes f) \circ J \circ \operatorname{diag}_\sharp \\
&\quad + (-1)^q (g \boxtimes d^pf) \circ J \circ \operatorname{diag}_\sharp \\
&= Q(f, d^qg) + (-1)^q Q(d^pf, g)
\end{aligned}
$$
이고, 둘째 항은 $\partial \circ \operatorname{diag}_\sharp = \operatorname{diag}_\sharp {} \circ \partial$이므로 $Q(f, g) \circ \partial = d^{p+q-1}Q(f, g)$이다.

$\boxtimes$가 쌍선형이므로 $Q$도 그렇다. $\varphi : X' \to X$가 연속이면 $(\varphi \times \varphi) \circ \operatorname{diag} = \operatorname{diag} {} \circ \varphi$이고 $J$는 자연스러우므로, 공간을 첨자로 적으면
$$
\begin{aligned}
&J_X \circ \operatorname{diag}_\sharp {} \circ \varphi_\sharp \\
&\quad = (\varphi_\sharp \otimes \varphi_\sharp) \circ J_{X'} \circ \operatorname{diag}_\sharp
\end{aligned}
$$
이다. $(g \boxtimes f) \circ (\varphi_\sharp \otimes \varphi_\sharp) = \varphi^\sharp g \boxtimes \varphi^\sharp f$이므로 $\varphi^\sharp Q(f, g) = Q(\varphi^\sharp f, \varphi^\sharp g)$이다.

$f$가 $C_p(A; R)$에서 $0$이라 하고 $j : A \to X$를 포함함수라 하자. $j^\sharp f = 0$이므로 $j^\sharp Q(f, g) = Q(0, j^\sharp g) = 0$이다. 곧 $Q(f, g)$는 $C_{p+q-1}(A; R)$에서 $0$이다. $g$가 $C_q(B; R)$에서 $0$이면 포함함수 $B \to X$에서 둘째 자리가 $0$이므로 $Q(f, g)$는 $C_{p+q-1}(B; R)$에서도 $0$이다.

**(2).** $f$와 $g$가 $a$와 $b$를 나타내는 코사이클이면 (1)의 오른쪽은 $d^{p+q-1}Q(f, g)$이므로 $b \smile a = (-1)^{pq} a \smile b$이다. 양쪽에 $(-1)^{pq}$을 곱한다.

**(3).** (i) $\operatorname{pr}_1$, $\operatorname{pr}_2$를 $X \times Y$의 사영이라 하자. $Y \times X$의 첫째 사영과 $\operatorname{sw}$의 합성은 $\operatorname{pr}_2$이고 둘째 사영과 $\operatorname{sw}$의 합성은 $\operatorname{pr}_1$이다. 컵곱의 자연성(컵곱과 코호몰로지 환의 (2)의 (iii))과 (2)에 의해
$$
\begin{aligned}
&\operatorname{sw}^*(b \times a) = \operatorname{pr}_2^*b \smile \operatorname{pr}_1^*a \\
&\quad = (-1)^{pq} \operatorname{pr}_1^*a \smile \operatorname{pr}_2^*b
\end{aligned}
$$
이다. (ii) 컵곱의 결합법칙으로 왼쪽은
$$
\begin{aligned}
&\operatorname{pr}_1^*a \smile (\operatorname{pr}_2^*b \smile \operatorname{pr}_1^*a') \\
&\quad \smile \operatorname{pr}_2^*b'
\end{aligned}
$$
이다. 괄호 안은 (2)에 의해 $(-1)^{qp'} \operatorname{pr}_1^*a' \smile \operatorname{pr}_2^*b$이다. 다시 결합법칙과 자연성을 쓰면 오른쪽이 된다.

**(4).** $\sigma$가 $A$의 $(p+q)$-단체이면 그 앞 면과 뒤 면도 $A$의 단체이므로 $f$가 들어 있는 두 곱의 값은 $0$이고, $B$의 단체에서는 $g$ 때문에 $0$이다. 곧 $f \smile g$와 $g \smile f$는 $C^{p+q}(X, \{A, B\}; R)$에 들고, 컵곱과 코호몰로지 환의 (1)에 의해 코사이클이다. (1)에 의해 $g \smile f - (-1)^{pq} f \smile g$는 $Q(f, g) \in C^{p+q-1}(X, \{A, B\}; R)$의 코경계이므로 첫 등식이 나온다. $\{A, B\}$가 제 합집합을 내부로 덮으면 포함이 유도하는 $H^{p+q}(X, A \cup B; R) \to H^{p+q}(X, \{A, B\}; R)$는 코호몰로지의 완전열과 절제의 (3)에 의해 동형사상이므로, 대응하는 원소도 같은 등식을 만족한다. $B = \emptyset$이면 $C_k(\emptyset; R)$가 영가군이므로 $C^k(X, \{A, \emptyset\}; R) = C^k(X, A; R)$이다.

**(5).** (i) $p^2$이 홀수이므로 (2)에 의해 $a \smile a = -a \smile a$이다. (ii) $x = a \smile a$에 (i)을 쓴다. $2u = 1$인 $u \in R$가 있고 $2x = 0$이면 $x = u(2x) = 0$이다. (iii) $R$에서 $2 = 0$이면 $-1 = 1$이므로 (2)의 부호는 모두 $1$이고, 모든 류 $x$에서 $2x = 0$이다. 보기는 이 증명의 끝에서 만든다.

(iv) $f \in Z^1(X; \mathbb{Z})$가 $a$를 나타낸다고 하자. 정수 $n$과 $n - 1$ 가운데 하나는 짝수이므로 $\sigma \in \operatorname{Sing}_1(X)$에서의 값이
$$
k(\sigma) = \tfrac{1}{2} f(\sigma)\bigl(f(\sigma) - 1\bigr)
$$
인 $k \in C^1(X; \mathbb{Z})$가 정해진다. $2$-단체 $\tau$에서 $r = f(\tau \circ [v_0, v_1])$, $s = f(\tau \circ [v_1, v_2])$로 두면, $f$가 코사이클이므로 $f(\tau \circ [v_0, v_2]) = r + s$이다. 따라서
$$
\begin{aligned}
&2(d^1k)(\tau) = s(s - 1) \\
&\quad - (r + s)(r + s - 1) + r(r - 1) \\
&= -2rs
\end{aligned}
$$
이고, $(f \smile f)(\tau) = rs$이므로 $f \smile f = -d^1k$이다.

**(6).** $a$, $b$가 코사이클 $f$, $g$의 류이고 $\xi$, $\eta$가 순환 $z$, $w$의 류라 하자. 곱공간의 퀴네트 정리의 (1)에 의해 $\xi \times \eta$는 $\operatorname{EZ}(z \otimes w)$의 류이므로, (나)에 의해 구하는 값은 $(f \boxtimes g)(\operatorname{AW}(\operatorname{EZ}(z \otimes w)))$이다. 에일렌베르크–질버 정리의 (2)에서 $\Phi = \operatorname{AW} {} \circ \operatorname{EZ}$로 둔 $L$과 $\partial(z \otimes w) = 0$에 의해
$$
\begin{aligned}
&\operatorname{AW}(\operatorname{EZ}(z \otimes w)) \\
&\quad = z \otimes w - \partial L(z \otimes w)
\end{aligned}
$$
이다. $f$와 $g$가 코사이클이므로 (가)에 의해 $(f \boxtimes g) \circ \partial = 0$이다. 따라서 값은 $(f \boxtimes g)(z \otimes w)$이고, 이것은 $m = p$이면 $f(z)g(w)$, $m \ne p$이면 $0$이다.

**(5)의 (iii)의 보기.** $\mathbb{R}\mathrm{P}^2$와 피복 사상인 표준 몫사상 $\pi : \mathbb{S}^2 \to \mathbb{R}\mathrm{P}^2$는 작용으로 얻는 피복의 예의 (3)의 것이다. $x \in \mathbb{S}^2$의 $0$이 아닌 첫 좌표가 양수이면 $h(x) = [0]$, 음수이면 $h(x) = [1]$로 두자. 그러면 $h : \mathbb{S}^2 \to \mathbb{Z}_2$이고 $h(-x) = h(x) + [1]$이다.

$k \ge 0$이라 하자. $\Delta^k$는 볼록이므로 $(s, t)$를 $(1 - t)s + tv_0$으로 보내는 호모토피로 [[contractible-space|축약가능]]하고, 그 항목의 (2)에 의해 단일연결이다. 또 $\Delta^k$의 점을 중심으로 하는 열린 공과 $\Delta^k$의 교집합은 볼록이어서 경로연결이므로 $\Delta^k$는 [[locally-path-connected-space|국소 경로연결 공간]]이다. 따라서 [[lifting-criterion|들어올림 판정법]]의 (4)에 의해, $\sigma \in \operatorname{Sing}_k(\mathbb{R}\mathrm{P}^2)$에는 $\pi \circ \tilde\sigma = \sigma$인 연속함수 $\tilde\sigma : \Delta^k \to \mathbb{S}^2$가 $\tilde\sigma(v_0)$으로 잡을 수 있는 두 점마다 하나씩, 정확히 둘 있다. $-\tilde\sigma$도 들어올림이므로 둘은 $\tilde\sigma$와 $-\tilde\sigma$이다. $1$-단체 $\sigma$에서
$$
f(\sigma) = h(\tilde\sigma(v_1)) - h(\tilde\sigma(v_0))
$$
으로 두면, $\tilde\sigma$를 $-\tilde\sigma$로 바꿀 때 두 항에 모두 $[1]$이 더해지므로 값은 들어올림을 어느 것으로 잡아도 같다. $2$-단체 $\tau$의 들어올림 $\tilde\tau$의 면은 $\tau$의 면의 들어올림이므로 $(d^1f)(\tau)$는 $h(\tilde\tau(v_i))$들의 합으로 쓰이고 모든 항이 지워진다. 곧 $f \in Z^1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$이다. $a = [f]$라 하자.

$s = (s_0, s_1, s_2) \in \Delta^2$에서 $s_1 < 1$이면 $r = s_2/(s_0 + s_2)$로 두고
$$
\begin{aligned}
&\tilde\tau(s) = \bigl(\cos \pi s_1,\ \sin \pi s_1 \cos \pi r, \\
&\qquad\quad \sin \pi s_1 \sin \pi r\bigr)
\end{aligned}
$$
로 두며 $\tilde\tau(v_1) = (-1, 0, 0)$으로 두자. 값은 $\mathbb{S}^2$의 점이고, $s$가 $v_1$로 가면 $\sin \pi s_1$이 $0$으로 가므로 $\tilde\tau$는 연속이다. $y_0 = (1, 0, 0)$이라 하면 세 변에서의 값은 $0 \le t \le 1$에서 다음과 같다.
$$
\begin{aligned}
&\tilde\tau(1 - t, t, 0) = (\cos \pi t, \sin \pi t, 0), \\
&\tilde\tau(0, 1 - t, t) = -(\cos \pi t, \sin \pi t, 0), \\
&\tilde\tau(1 - t, 0, t) = y_0
\end{aligned}
$$
$\tau = \pi \circ \tilde\tau$로 두면 면 $\tau \circ [v_0, v_1]$과 $\tau \circ [v_1, v_2]$는 같은 $1$-단체이다. 이것을 $\gamma$라 하자. $\tau \circ [v_0, v_2]$는 점 $\pi(y_0)$의 상수 $1$-단체 $e_1$이다. 같은 점의 상수 $2$-단체를 $e_2$라 하면 $\partial e_2 = e_1 - e_1 + e_1 = e_1$이고, 계수가 $\mathbb{Z}_2$이므로
$$
\partial(\tau + e_2) = 2\gamma - e_1 + e_1 = 0
$$
이다. 한편 $f(\gamma) = h(-y_0) - h(y_0) = [1]$이고 $f(e_1) = [0]$이므로
$$
\begin{aligned}
&(f \smile f)(\tau + e_2) \\
&\quad = f(\gamma)f(\gamma) + f(e_1)f(e_1) = [1]
\end{aligned}
$$
이다. 곧 $\langle a \smile a, [\tau + e_2] \rangle = [1] \ne [0]$이므로 $a \smile a \ne 0$이다.
:::

## 예시와 반례

:::example[1차 코사이클 둘의 컵곱]
$f, g \in Z^1(X; R)$이면 $J$를 펼치지 않고도 (2)를 볼 수 있습니다. $1$-단체 $\sigma$에서의 값이 $u(\sigma) = -f(\sigma)g(\sigma)$인 코사슬을 $u$라 합시다. $2$-단체 $\tau$의 변 $v_0v_1$과 $v_1v_2$에서 $f$의 값이 $r$, $s$이고 $g$의 값이 $r'$, $s'$이면, 변 $v_0v_2$에서의 값은 $r + s$와 $r' + s'$입니다. 그러므로
$$
\begin{aligned}
&(d^1u)(\tau) = -ss' \\
&\quad + (r + s)(r' + s') - rr' \\
&= rs' + sr'
\end{aligned}
$$
입니다. $rs' = (f \smile g)(\tau)$이고 $sr' = (g \smile f)(\tau)$이므로 $g \smile f + f \smile g = d^1u$입니다. $J$를 차수 $1$에서 펼치면 (1)의 $Q(f, g)$가 바로 이 $u$입니다. $\sigma$에서의 값에는 $-g(\sigma)f(\sigma)$와, $\sigma(v_0)$의 상수 $1$-단체 $e$가 나오는 항 $g(e)f(\sigma)$만 나타나고, $g$가 코사이클이면 $g(e) = 0$이기 때문입니다.
:::

:::example[교차곱의 부호를 평가로 확인하기]
$R = \mathbb{Z}$이고 $a \in H^1(X; \mathbb{Z})$, $b \in H^1(Y; \mathbb{Z})$, $\xi \in H_1(X; \mathbb{Z})$, $\eta \in H_1(Y; \mathbb{Z})$가 $\langle a, \xi \rangle = 2$, $\langle b, \eta \rangle = 3$을 만족한다고 합시다. (6)에 의해 $\langle a \times b, \xi \times \eta \rangle = 6$입니다. 퀴네트 정리의 (2)의 (v)에 의해 $\operatorname{sw}_*(\xi \times \eta) = -\eta \times \xi$이므로
$$
\begin{aligned}
&\langle \operatorname{sw}^*(b \times a), \xi \times \eta \rangle \\
&\quad = -\langle b \times a, \eta \times \xi \rangle = -6
\end{aligned}
$$
입니다. (3)의 (i)이 주는 값 $-\langle a \times b, \xi \times \eta \rangle = -6$과 같습니다. 코호몰로지와 호몰로지에서 따로 정한 부호가 서로 맞습니다.
:::

:::counterexample[등급을 잊은 교환법칙]
원 $\mathbb{T}$의 $1$-단체 $\sigma$를 $\sigma(s) = \exp(2\pi i\,\tilde\sigma(s))$인 연속함수 $\tilde\sigma : \Delta^1 \to \mathbb{R}$로 들어올리고([[continuous-logarithm|연속 로그]]의 (1)과 (6)의 (i)), $\tilde\sigma(v_1)$을 넘지 않는 가장 큰 정수에서 $\tilde\sigma(v_0)$을 넘지 않는 가장 큰 정수를 뺀 것을 $w(\sigma)$라 합시다. 두 들어올림의 차는 정수인 상수이므로([[exponential-covering-of-circle|e 는 피복 사상이다]]의 (3)의 (ii)) $w(\sigma)$는 잘 정해지고, $2$-단체의 들어올림의 면을 쓰면 $w \in Z^1(\mathbb{T}; \mathbb{Z})$입니다. 한 바퀴 도는 경로의 류를 $\zeta$라 하면 $\langle [w], \zeta \rangle = 1$입니다.

$a = \operatorname{pr}_1^*[w]$, $b = \operatorname{pr}_2^*[w] \in H^1(\mathbb{T} \times \mathbb{T}; \mathbb{Z})$라 합시다. $a \smile b = [w] \times [w]$이므로 (6)에 의해 $\langle a \smile b, \zeta \times \zeta \rangle = 1$이고, (2)에 의해 $\langle b \smile a, \zeta \times \zeta \rangle = -1$입니다. 따라서 $a \smile b \ne b \smile a$이고, $\mathbb{T} \times \mathbb{T}$의 정수 계수 코호몰로지 환은 가환환이 아닙니다.
:::

:::counterexample[2차 류의 제곱]
짝수 차 류에서는 (5)의 (i)이 성립하지 않을 수 있습니다. 앞의 반례의 $w$와 $\zeta$를 쓰고 $T = \mathbb{T} \times \mathbb{T}$, $\theta = [w] \times [w] \in H^2(T; \mathbb{Z})$로 둡시다. $T \times T$의 $2$차 류
$$
\lambda = \theta \times 1 + 1 \times \theta
$$
를 제곱해 봅시다. (3)의 (ii)에 의해 $\theta \smile \theta = -([w] \smile [w]) \times ([w] \smile [w])$이고, (5)의 (iv)에 의해 $[w] \smile [w] = 0$이므로 $\theta \smile \theta = 0$입니다. $\theta$의 차수가 짝수이므로 (3)의 (ii)에 의해 $(\theta \times 1) \smile (1 \times \theta)$와 $(1 \times \theta) \smile (\theta \times 1)$은 모두 $\theta \times \theta$입니다. 그러므로
$$
\lambda \smile \lambda = 2\,(\theta \times \theta)
$$
입니다. (6)에 의해 $\langle \theta, \zeta \times \zeta \rangle = 1$이고, 다시 (6)에 의해 $\lambda \smile \lambda$의 $(\zeta \times \zeta) \times (\zeta \times \zeta)$에서의 값은 $2$입니다. 따라서 $\lambda \smile \lambda$도, 그 $2$배도 $0$이 아닙니다.
:::

## 확인 질문

:::check[계수가 법 3의 정수일 때]
$a \in H^5(X; \mathbb{Z}_3)$이면 $a \smile a$는 무엇입니까?

---

$0$입니다. $\mathbb{Z}_3$에서 $[2][2] = [4] = [1]$이므로 $[2]$는 가역원이고, $5$는 홀수이므로 (5)의 (ii)를 쓸 수 있습니다.
:::

:::check[실사영평면의 류를 정수 계수로 올릴 수 있는가]
(5)의 (iii)의 $f \in Z^1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$가, 어떤 $g \in Z^1(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$의 값을 법 $2$로 읽은 코사이클과 코경계만큼만 다를 수 있습니까?

---

없습니다. $g$의 값을 법 $2$로 읽은 것을 $\bar g$라 합시다. (5)의 (iv)에 의해 $g \smile g$는 정수 계수의 코경계이고, 값을 모두 법 $2$로 읽으면 $\bar g \smile \bar g$도 코경계입니다. $f$와 $\bar g$의 류가 같다면 $[f] \smile [f] = [\bar g] \smile [\bar g] = 0$이 되어 (5)의 (iii)과 어긋납니다.
:::
