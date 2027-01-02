---
title: 상대 컵곱
title_en: The Relative Cup Product
aliases: [상대 컵곱, 쌍의 컵곱, 쐐기공간의 컵곱, relative cup product]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55N45"]
level: grad
summary: 두 부분집합 A, B 가 합집합을 내부로 덮으면 (X, A)의 류와 (X, B)의 류의 컵곱이 (X, A ∪ B)의 류로 정해진다. 자연성과 결합법칙, 긴 완전열의 연결 준동형과의 관계를 증명하고, 열린집합들로 공간을 덮었을 때 조각마다 하나씩 사라지는 류들의 곱이 0이라는 결과와 쐐기공간에서 다른 조각끼리의 곱이 0이라는 결과를 얻는다.
requires: [module, singular-cohomology, cup-product, exact-sequences-in-singular-cohomology, singular-simplex-and-chain-complex, wedge-of-spaces, contractible-space, bilinear-map-of-modules]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "31 A plethora of products, p. 92"
    checked: original
    note: "출처는 (X, A)의 류에 X 의 류를 곱하는 경우를 쌍 (X, A)에서 (X × X, X × A)로 가는 대각사상으로 정하고, 쌍의 긴 완전열이 H^*(X) 가군의 열이라고 적는다. 그 바탕이 되는 상대 교차곱은 숙제로 둔다. 상대 코호몰로지에는 단위원이 없고 H^*(X) 위의 가군이라고 적는 것은 확인 질문 '부분공간의 코호몰로지를 곱하는 가군'과 겹친다. 이 항목은 코사슬에서 바로 정하고, 부분집합 둘을 다룬다."
  - ref: chen-napkin
    loc: "Application of cohomology 장, tex/homology/cup-product.tex:494–567"
    checked: original
    note: "출처는 두 부분집합이 같은 경우의 상대 컵곱을 한 문장으로 설명하고, 축약 코호몰로지에는 항등원이 없을 때가 많다고 적는다. 쐐기공간의 정리는 축약 코호몰로지 전체의 동형으로 적혀 있고 증명은 두 공간의 포함으로 사상을 정하는 데까지이다. 이 항목의 (4)의 (iii)은 그 가운데 다른 조각끼리의 곱이 0 이라는 부분이고, 밑점에 축약가능한 열린 근방이 있다는 가정을 둔다."
  - ref: srinivasan-category-of-metric-spaces
    loc: "3. Theorem 3.5, pp. 5–6"
    checked: original
    note: "출처는 거리공간을 아무 부분집합으로 덮는 경우를 체흐 코호몰로지로 다루고, 사라지는 류를 열린집합의 상대 류로 올려 곱하는 논법을 쓴다. 이 항목의 (4)의 (ii)는 그 논법을 특이 코호몰로지와 열린 덮개에 쓴 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$, $q$는 정수이며 $X$, $X'$, $Y$는 위상공간이고 $A, B \subseteq X$이다. 코사슬과 $H^p(X, A; R)$, 류 $[f]$, 유도 준동형, 제한 $a|_A$는 [[singular-cohomology|특이 코호몰로지]]의 것이고 계수는 늘 $R$이다. 코사슬의 컵곱 $f \smile g$, 류의 컵곱, $1$, 교차곱은 [[cup-product|컵곱과 코호몰로지 환]]의 것이다. 집합족에서 사라지는 코사슬의 복합체 $C^*(X, \mathcal{A}; R)$와 $H^p(X, \mathcal{A}; R)$, 집합족이 제 합집합을 내부로 덮는다는 말, 연결 준동형 $\delta^p$는 [[exact-sequences-in-singular-cohomology|코호몰로지의 완전열과 절제]]의 것이다. 쐐기공간 $X \vee Y$는 [[wedge-of-spaces|쐐기공간]]의 것이다.

다음이 성립한다.

1. (상대 컵곱) $f \in C^p(X, A; R)$, $g \in C^q(X, B; R)$이면 $f \smile g \in C^{p+q}(X, \{A, B\}; R)$이다. $\{A, B\}$가 제 합집합을 내부로 덮는다고 하자. $A$와 $B$가 모두 열린집합이거나, 하나가 다른 하나를 품으면 그렇다. 그러면 쌍선형사상
   $$
   \begin{aligned}
   &H^p(X, A; R) \times H^q(X, B; R) \\
   &\quad \to H^{p+q}(X, A \cup B; R)
   \end{aligned}
   $$
   으로서, 모든 코사이클 $f$, $g$에서 $([f], [g])$의 값의 $H^{p+q}(X, \{A, B\}; R)$에서의 상이 $f \smile g$의 류인 것이 정확히 하나 있다. 이것을 **상대 컵곱**(relative cup product)이라 하고 $a \smile b$로 쓴다. 하나가 다른 하나를 품으면 $f \smile g \in C^{p+q}(X, A \cup B; R)$이고 $[f] \smile [g] = [f \smile g]$이다. $A = B = \emptyset$이면 이것은 컵곱이다.
2. (자연성) $\varphi : X' \to X$가 연속이고 $A', B' \subseteq X'$이 $\varphi(A') \subseteq A$, $\varphi(B') \subseteq B$를 만족하며 $\{A, B\}$와 $\{A', B'\}$이 모두 제 합집합을 내부로 덮으면 $\varphi^*(a \smile b) = \varphi^*a \smile \varphi^*b$이다. 특히 $a \in H^p(X, A; R)$, $b \in H^q(X, B; R)$의 $H^*(X; R)$에서의 상을 $a_0$, $b_0$이라 하면 $a \smile b$의 상은 $a_0 \smile b_0$이다.
3. (단위원과 결합법칙) $a \in H^p(X, A; R)$이면 $1 \smile a = a = a \smile 1$이다. $A, B, C \subseteq X$가 모두 열린집합이면 $a \in H^*(X, A; R)$, $b \in H^*(X, B; R)$, $c \in H^*(X, C; R)$에 대하여 $H^*(X, A \cup B \cup C; R)$에서
   $$
   (a \smile b) \smile c = a \smile (b \smile c)
   $$
   이다($a$, $b$, $c$는 저마다 한 차수의 원소이다). 셋 가운데 둘이 공집합이면 나머지 하나는 열린집합이 아니어도 된다.
4. (사라지는 곱)
   - (i) $\{A, B\}$가 제 합집합을 내부로 덮고 $A \cup B = X$라 하자. $a \in H^p(X; R)$, $b \in H^q(X; R)$가 $a|_A = 0$, $b|_B = 0$을 만족하면 $a \smile b = 0$이다.
   - (ii) $m \ge 1$이고 $A_1, \dots, A_m$이 $X$를 덮는 열린집합이며 차수가 $p_k$인 류 $a_k \in H^{p_k}(X; R)$가 모든 $k$에서 $a_k|_{A_k} = 0$을 만족하면 $a_1 \smile \cdots \smile a_m = 0$이다.
   - (iii) $x_0 \in X$와 $y_0 \in Y$가 저마다 축약가능한 열린 근방을 갖는다고 하자. $p, q \ge 1$이고 $a \in H^p(X; R)$, $b \in H^q(Y; R)$이면 $a \times b$를 $X \vee Y \subseteq X \times Y$로 제한한 것은 $0$이다. 곧 $X \vee Y$에서 $X$와 $Y$로 가는 사영으로 당긴 두 류의 컵곱은 $0$이다.
5. (연결 준동형) $a \in H^p(A; R)$, $b \in H^q(X; R)$이면 $H^{p+q+1}(X, A; R)$에서
   $$
   \begin{aligned}
   &\delta^{p+q}(a \smile b|_A) = \delta^pa \smile b, \\
   &\delta^{p+q}(b|_A \smile a) = (-1)^q\, b \smile \delta^pa
   \end{aligned}
   $$
   이다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$, $q$ integers, $X$, $X'$, $Y$ topological spaces and $A, B \subseteq X$. Coefficients are in $R$.

The following hold.

1. (Relative cup product) If $f \in C^p(X, A; R)$ and $g \in C^q(X, B; R)$, then $f \smile g \in C^{p+q}(X, \{A, B\}; R)$. Suppose $\{A, B\}$ covers its union by interiors, as it does when $A$ and $B$ are open or when one contains the other. Then there is exactly one bilinear map $H^p(X, A; R) \times H^q(X, B; R) \to H^{p+q}(X, A \cup B; R)$, the **relative cup product** $a \smile b$, such that the image of $[f] \smile [g]$ in $H^{p+q}(X, \{A, B\}; R)$ is the class of $f \smile g$. If one of $A$, $B$ contains the other, then $f \smile g \in C^{p+q}(X, A \cup B; R)$ and $[f] \smile [g] = [f \smile g]$. For $A = B = \emptyset$ this is the cup product.
2. (Naturality) If $\varphi : X' \to X$ is continuous, $\varphi(A') \subseteq A$, $\varphi(B') \subseteq B$ and both $\{A, B\}$ and $\{A', B'\}$ cover their unions by interiors, then $\varphi^*(a \smile b) = \varphi^*a \smile \varphi^*b$. In particular the image of $a \smile b$ in $H^*(X; R)$ is the product of the images of $a$ and $b$.
3. (Unit and associativity) $1 \smile a = a = a \smile 1$ for $a \in H^p(X, A; R)$. If $A$, $B$, $C$ are open, then $(a \smile b) \smile c = a \smile (b \smile c)$ in $H^*(X, A \cup B \cup C; R)$ for homogeneous $a$, $b$, $c$. If two of the three sets are empty, the third need not be open.
4. (Vanishing products)
   - (i) Let $\{A, B\}$ cover its union by interiors and $A \cup B = X$. If $a|_A = 0$ and $b|_B = 0$, then $a \smile b = 0$.
   - (ii) Let $m \ge 1$, let $A_1, \dots, A_m$ be open sets covering $X$, and let $a_k \in H^{p_k}(X; R)$ satisfy $a_k|_{A_k} = 0$ for all $k$. Then $a_1 \smile \cdots \smile a_m = 0$.
   - (iii) Suppose $x_0 \in X$ and $y_0 \in Y$ have contractible open neighbourhoods. If $p, q \ge 1$, $a \in H^p(X; R)$ and $b \in H^q(Y; R)$, then $a \times b$ restricts to $0$ on $X \vee Y \subseteq X \times Y$.
5. (Connecting homomorphism) For $a \in H^p(A; R)$ and $b \in H^q(X; R)$, in $H^{p+q+1}(X, A; R)$ we have $\delta^{p+q}(a \smile b|_A) = \delta^pa \smile b$ and $\delta^{p+q}(b|_A \smile a) = (-1)^q\, b \smile \delta^pa$.
:::

## 직관

$A$에 든 도형에서 값이 $0$인 자와 $B$에 든 도형에서 값이 $0$인 자를 곱하면, $A$에 든 도형에서도 $B$에 든 도형에서도 $0$입니다. 두 인자 가운데 하나가 늘 $0$이기 때문입니다. 그러면 곱은 $(X, A \cup B)$의 류일 것 같지만 한 가지가 모자랍니다. $A$와 $B$에 걸친 단체에서는 곱이 $0$이라는 보장이 없습니다. 이 틈은 작은 단체로 메웁니다. $A$와 $B$가 열려 있으면 걸친 단체를 잘게 나누어 어느 한쪽에 들게 할 수 있으므로, 코사슬은 달라도 코호몰로지는 같습니다.

이 정의에서 가장 자주 쓰는 것은 곱이 $0$이 되는 경우입니다. 류 $a$가 $A$에서 사라지면 $a$를 $(X, A)$의 류로 올릴 수 있습니다. 그런 류를 조각마다 하나씩 모아 곱하면 곱은 조각을 모두 합친 것, 곧 $X$ 전체에서 사라지는 류로 올라가는데, $(X, X)$의 코호몰로지는 영가군입니다. 거꾸로 읽으면, 곱이 $0$이 아닌 류가 여럿 있는 공간은 단순한 조각 몇 개로 덮을 수 없습니다.

## 증명

:::idea
단체 하나가 $A$에 들면 그 앞 면도, $B$에 들면 그 뒤 면도 그렇다. 나머지는 $\{A, B\}$에서 사라지는 코사슬의 코호몰로지가 $H^*(X, A \cup B; R)$와 같다는 것을 쓴다.
:::

:::hint
(4)의 (i)에서 쌍 $(X, A)$의 긴 완전열을 쓰면 $a$는 어디에서 옵니까? $H^*(X, X; R)$는 무엇입니까?
:::

:::proof
**(1).** $\sigma(\Delta^{p+q}) \subseteq A$이면 앞 면 $\sigma_{\le p}$의 상도 $A$에 들므로 $f(\sigma_{\le p}) = 0$이고, $\sigma(\Delta^{p+q}) \subseteq B$이면 $g(\sigma_{\ge p}) = 0$이다. 따라서 $f \smile g$는 두 경우에 모두 $0$이다. $p < 0$이거나 $q < 0$이면 곱은 $0$이다.

열린집합 $A$, $B$는 $A \cup B$에서도 열려 있고, $B \subseteq A$이면 $A \cup B = A$의 내부는 $A$ 자신이므로 두 경우 모두 집합족이 제 합집합을 내부로 덮는다. $f$, $g$가 코사이클이면 컵곱의 (1)에 의해 $f \smile g$도 코사이클이다. $k \in C^{p-1}(X, A; R)$이면 $d^{p-1}k \smile g = d^{p+q-1}(k \smile g)$이고 $k \smile g \in C^{p+q-1}(X, \{A, B\}; R)$이며, 둘째 인자를 코경계로 바꿀 때도 같다. 그러므로 $([f], [g])$를 $f \smile g$의 류로 보내는 쌍선형사상 $H^p(X, A; R) \times H^q(X, B; R) \to H^{p+q}(X, \{A, B\}; R)$가 있다. 코호몰로지의 완전열과 절제의 (3)의 동형사상의 역을 이으면 구하는 사상이고, 하나뿐인 것은 그것이 동형사상이기 때문이다. $B \subseteq A$이면 $\{A, B\}$에서 사라지는 것과 $A \cup B = A$의 단체에서 사라지는 것이 같다. $A \subseteq B$일 때도 그렇다.

**(2).** $\varphi^\sharp$은 $C^*(X, \{A, B\}; R)$를 $C^*(X', \{A', B'\}; R)$로, $C^*(X, A \cup B; R)$를 $C^*(X', A' \cup B'; R)$로 보내고 포함과 맞바뀐다. $\varphi^\sharp(f \smile g) = \varphi^\sharp f \smile \varphi^\sharp g$이므로 두 쪽의 $H^{p+q}(X', \{A', B'\}; R)$에서의 상이 같고, 따라서 두 쪽이 같다. 둘째 문장은 $\varphi = i_X$, $A' = B' = \emptyset$인 경우이다.

**(3).** 코사슬에서 $1_X \smile f = f = f \smile 1_X$이고, $1_X$는 쌍 $(X, \emptyset)$의 코사이클이므로 첫 등식은 (1)의 끝에서 나온다.

집합족 $\mathcal{A} = \{A, B, C\}$라 하자. $a = [f]$, $b = [g]$, $c = [k]$이고 $a \smile b$를 나타내는 코사이클 $e \in C^*(X, A \cup B; R)$를 잡자. (1)에 의해 $e - f \smile g = dl$인 $l \in C^*(X, \{A, B\}; R)$가 있다. 그러면
$$
\begin{aligned}
&e \smile k - (f \smile g) \smile k \\
&\quad = dl \smile k = d(l \smile k)
\end{aligned}
$$
이다(위첨자를 생략했다). $l \smile k$는 $A$, $B$의 단체에서는 첫 인자 때문에, $C$의 단체에서는 둘째 인자 때문에 $0$이므로 $C^*(X, \mathcal{A}; R)$의 원소이다. $(a \smile b) \smile c$의 $H^*(X, \{A \cup B, C\}; R)$에서의 상은 $e \smile k$의 류이므로, $H^*(X, \mathcal{A}; R)$에서의 상은 $(f \smile g) \smile k$의 류이다. 같은 방법으로 $a \smile (b \smile c)$의 상은 $f \smile (g \smile k)$의 류이고, 두 코사슬은 같다. $\mathcal{A}$의 원소는 열린집합이므로 $H^*(X, A \cup B \cup C; R) \to H^*(X, \mathcal{A}; R)$는 동형사상이고, 따라서 두 류가 같다. 셋 가운데 둘이 공집합이면 쓰인 집합족이 모두 제 합집합을 내부로 덮으므로 같은 증명이 통한다.

**(4).** (i) $a|_A = 0$이므로 쌍 $(X, A)$의 긴 완전열에 의해 $a$는 어떤 $a' \in H^p(X, A; R)$의 상이다. 같은 까닭으로 $b$는 어떤 $b' \in H^q(X, B; R)$의 상이다. (2)에 의해 $a \smile b$는 $a' \smile b' \in H^{p+q}(X, X; R)$의 상인데, 이 가군은 영가군이다(특이 코호몰로지의 (5)).

(ii) $S_k = A_1 \cup \cdots \cup A_k$로 두고, $a_1 \smile \cdots \smile a_k$가 $H^*(X, S_k; R)$의 원소의 상이라는 것을 $k$에 대한 귀납법으로 보인다. $k = 1$이면 $a_1|_{A_1} = 0$에서 나온다. $k$일 때 $c \in H^*(X, S_k; R)$의 상이고 $a_{k+1}$이 $a' \in H^{p_{k+1}}(X, A_{k+1}; R)$의 상이면, $S_k$와 $A_{k+1}$은 열린집합이므로 $c \smile a' \in H^*(X, S_{k+1}; R)$가 있고 (2)에 의해 그 상은 $a_1 \smile \cdots \smile a_{k+1}$이다. $k = m$이면 $S_m = X$이다.

(iii) $N_X$, $N_Y$를 그런 근방이라 하고, $X \vee Y$에서 $X$와 $Y$로 가는 사영의 제한을 $r_X$, $r_Y$로 쓰자. 둘은 연속이다. $A = r_X^{-1}(N_X)$와 $B = r_Y^{-1}(N_Y)$는 $X \vee Y$의 열린집합이다. $X \vee Y$의 점 $(x, y)$는 $x = x_0$이거나 $y = y_0$이므로 $A \cup B = X \vee Y$이다. $r_X$의 제한 $A \to N_X$를 생각하면 $(r_X^*a)|_A$는 $a|_{N_X} \in H^p(N_X; R)$를 당긴 것이고, $p \ge 1$이므로 이 가군은 영가군이다(특이 코호몰로지의 (5)). 같은 까닭으로 $(r_Y^*b)|_B = 0$이다. (i)에 의해 $r_X^*a \smile r_Y^*b = 0$이다. 교차곱의 정의와 컵곱의 (2)의 (iii)에 의해 이것은 $a \times b$의 제한이다.

**(5).** $a = [f]$, $b = [g]$이고 $\tilde{f} \in C^p(X; R)$가 $f$를 넓힌 코사슬이라 하자. $\tilde{f} \smile g$는 $A$의 단체에서 $f \smile g|_A$와 같고, $d^qg = 0$이므로
$$
d^{p+q}(\tilde{f} \smile g) = d^p\tilde{f} \smile g
$$
이다. $d^p\tilde{f} \in Z^{p+1}(X, A; R)$의 류는 $\delta^pa$이므로 첫 등식을 얻는다. 또 $g \smile \tilde{f}$는 $g|_A \smile f$를 넓힌 것이고 $d^{p+q}(g \smile \tilde{f}) = (-1)^q g \smile d^p\tilde{f}$이다.
:::

## 예시와 반례

:::example[축약가능한 열린집합 둘로 덮이는 공간]
$X = U \cup V$이고 $U$, $V$가 축약가능한 열린집합이라 합시다. $p, q \ge 1$이면 $H^p(U; R)$와 $H^q(V; R)$가 영가군이므로 모든 $a \in H^p(X; R)$, $b \in H^q(X; R)$가 (4)의 (i)의 가정을 만족하고, $a \smile b = 0$입니다. $n \ge 1$인 구면 $\mathbb{S}^n$에서 한 점을 뺀 것 둘이 그런 덮개입니다. [[cup-product|컵곱과 코호몰로지 환]]의 첫 예시에 의해 원환면 $\mathbb{T} \times \mathbb{T}$에는 곱이 $0$이 아닌 두 $1$차 류가 있으므로, 원환면은 축약가능한 열린집합 둘로 덮을 수 없습니다.
:::

:::example[원 둘의 쐐기공간]
$X = Y = \mathbb{T}$이고 $x_0 = y_0 = 1$이라 합시다. $\mathbb{T}$에서 $1$은 열린 호를 근방으로 가지므로 (4)의 (iii)을 쓸 수 있습니다. 원환면에서 $[w] \times [w] \ne 0$이었지만, 두 원 $\mathbb{T} \times \{1\}$과 $\{1\} \times \mathbb{T}$의 합집합 위에서는 $0$입니다.
:::

:::counterexample[내부로 덮지 않으면]
$X = [0, 1]$, $A = [0, \tfrac{1}{2}]$, $B = (\tfrac{1}{2}, 1]$이라 합시다. $A \cup B = X$이므로 $H^1(X, A \cup B; R)$는 영가군입니다. 그러나 $A$에서 $0$, $B$에서 $1$인 $0$-코사슬 $u$의 코경계 $d^0u$는 $A$의 단체와 $B$의 단체에서 $0$이면서 $C^0(X, \{A, B\}; R)$의 원소의 코경계가 아닙니다. 그래서 $H^1(X, \{A, B\}; R)$는 영가군이 아니고, 두 가군을 같은 것으로 볼 수 없습니다. $f \smile g$의 류를 $(X, A \cup B)$로 옮기는 단계가 이런 짝에서는 막힙니다.
:::

## 확인 질문

:::check[부분공간의 코호몰로지를 곱하는 가군]
$H^*(X; R)$는 환인데 $H^*(X, A; R)$에는 어떤 구조가 있습니까?

---

(1)과 (3)에서 $B = \emptyset$으로 두면 $H^*(X; R)$의 원소를 $H^*(X, A; R)$의 원소에 곱할 수 있고, 곱은 다시 $H^*(X, A; R)$에 들며 결합법칙과 단위원의 등식을 만족합니다. $H^*(X, A; R)$의 원소끼리도 곱할 수 있지만, 예컨대 $X$가 경로연결이고 $A \ne \emptyset$이면 $H^0(X, A; R)$가 영가군이어서 $1$의 구실을 할 원소가 없습니다.
:::

:::check[곱이 0이 아닌 류 셋]
$X$에 $a \smile b \smile c \ne 0$인 양수 차수의 류 $a$, $b$, $c$가 있으면 $X$를 축약가능한 열린집합 몇 개로 덮을 수 없습니까?

---

세 개 이하로는 덮을 수 없습니다. $m \le 3$개로 덮였다면 앞의 $m$개를 조각에 하나씩 대응시켜 (4)의 (ii)를 쓰면 그 곱이 $0$이고, 나머지를 더 곱해도 $0$입니다. $X = \emptyset$일 때는 이런 류가 없으므로 $m \ge 1$입니다.
:::
