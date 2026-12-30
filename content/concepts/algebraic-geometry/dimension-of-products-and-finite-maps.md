---
title: 유한 다항사상과 곱의 차원
title_en: Dimension under Finite Maps, Images and Products
aliases: [유한한 정칙사상, 상의 차원, 곱의 차원, 원뿔의 차원, finite regular map, dimension of a product, dimension of an image, dimension of the affine cone]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "14E05"]
level: undergrad
summary: 유한한 정칙사상은 닫힌집합의 차원을 보존하므로, 아핀 다양체가 k^d 위에 유한하고 전사로 놓이면 d 가 차원이다. 정칙사상의 상의 폐포는 차원이 처음보다 커지지 않는다. 곱의 차원은 두 차원의 합이고, 사영공간의 닫힌집합의 원뿔은 차원이 하나 크다.
requires: [algebraically-closed-field, algebraic-set, dense-subset, irreducible-topological-space, irreducible-components-of-a-space, coordinate-ring-of-an-algebraic-set, dominant-maps-and-closed-embeddings, finite-polynomial-map, product-of-algebraic-sets, integral-element-over-a-ring, krull-dimension, dimension-of-an-integral-extension, dimension-and-algebraic-independence, projective-space-over-a-field, projective-algebraic-set, homogeneous-coordinate-ring, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, segre-embedding-and-products, dimension-of-a-variety]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Remark 1.17 (p.6)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 출처는 다양체 X 의 차원이, X 에서 사영공간으로 가는 상이 조밀한 유리사상이 있는 사영공간의 차원 가운데 가장 큰 수라고 증명 없이 적는다. (3)의 둘째 문장은 이 수가 dim X 를 넘지 않는 까닭이 된다."
  - ref: stacks-project-algebra
    loc: "절 Homomorphisms and dimension, Lemma 00OK, algebra.tex:27378–27390"
    checked: original
    note: "정수적 확대인 두 환의 크룰 차원이 같다는 보조정리이다. (1)의 (iii)은 이 사이트의 같은 사실을 좌표환에 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. 준사영 다양체와 $\mathcal{O}(X)$는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 정칙사상과 당김 $\varphi^*$와 아핀은 [[regular-map|정칙사상]], 곱 $X \times Y$는 [[segre-embedding-and-products|세그레 매장과 곱]], $\dim$은 [[dimension-of-a-variety|다양체의 차원]]의 것이다. $\mathbb{P}^n(k)$는 [[projective-space-over-a-field|체 위의 사영공간]], $\operatorname{Cone}(X)$는 [[homogeneous-coordinate-ring|동차 좌표환과 원뿔]]의 것이다.

**유한한 정칙사상.** $X$와 $Y$가 공집합이 아닌 아핀 다양체이고 $\varphi : X \to Y$가 정칙사상이라 하자. $\mathcal{O}(X)$가 부분환 $\varphi^*(\mathcal{O}(Y))$의 [[integral-element-over-a-ring|정수적 확대]]일 때 $\varphi$가 **유한**(finite)하다고 한다. $X$와 $Y$가 [[algebraic-set|대수적 집합]]이면 이것은 [[finite-polynomial-map|유한 다항사상]]의 뜻과 같다.

다음이 성립한다.

1. (유한한 정칙사상) $X$와 $Y$가 공집합이 아닌 아핀 다양체이고 $\varphi : X \to Y$가 정칙사상이라 하자.
   - (i) $\alpha : X' \to X$와 $\beta : Y \to Y'$이 아핀 다양체의 동형사상이면, $\varphi$가 유한한 것은 정확히 $\beta \circ \varphi \circ \alpha$가 유한할 때이다.
   - (ii) $\varphi$가 유한하면 $\varphi$는 닫힌 사상이고, 모든 $q \in Y$에서 $\varphi^{-1}(\{q\})$는 유한집합이다. $\varphi$가 유한하고 상이 조밀하면 $\varphi$는 전사이다.
   - (iii) $\varphi$가 유한하고 $Z$가 $X$의 공집합이 아닌 닫힌집합이면 $\dim \varphi(Z) = \dim Z$이다. 특히 $\dim X = \dim \varphi(X) \le \dim Y$이고, $\varphi$가 유한하고 전사이면 $\dim X = \dim Y$이다.
2. (정규화) $X$가 공집합이 아닌 아핀 다양체이면 유한하고 전사인 정칙사상 $X \to k^d$가 있는 정수 $d \ge 0$이 있고, 그런 $d$는 $\dim X$뿐이다.
3. (상의 차원) $X$와 $Y$가 준사영 다양체이고 $X \ne \emptyset$이며 $\varphi : X \to Y$가 정칙사상이라 하자. $\varphi(X)$의 $Y$에서의 폐포를 $Y'$이라 하면 $\dim Y' \le \dim X$이다. 특히 $\varphi$의 상이 $Y$에서 [[dense-subset|조밀하면]] $\dim Y \le \dim X$이다.
4. (곱) $X$와 $Y$가 공집합이 아닌 준사영 다양체이면
   $$
   \dim (X \times Y) = \dim X + \dim Y
   $$
   이다. $X_1, \dots, X_r$과 $Y_1, \dots, Y_s$가 $X$와 $Y$의 [[irreducible-components-of-a-space|기약 성분]]을 한 번씩 늘어놓은 것이면, $X_i \times Y_j$($1 \le i \le r$, $1 \le j \le s$)는 $X \times Y$의 기약 성분을 한 번씩 늘어놓은 것이다.
5. (원뿔) $X$가 $\mathbb{P}^n(k)$의 공집합이 아닌 닫힌집합이면 $\dim \operatorname{Cone}(X) = \dim X + 1$이다. $\operatorname{Cone}(\emptyset) = \{0\}$의 차원은 $0$이다.
:::

:::english
Let $k$ be an algebraically closed field. Quasi-projective varieties and $\mathcal{O}(X)$ are those of regular functions on quasi-projective varieties; regular maps, the pullback $\varphi^*$, and affine varieties are those of regular maps; the product $X \times Y$ is that of the Segre embedding and products, and $\dim$ that of the dimension of a variety. $\mathbb{P}^n(k)$ is that of projective space over a field, and $\operatorname{Cone}(X)$ that of homogeneous coordinate rings and cones.

**Finite regular maps.** Let $X$ and $Y$ be nonempty affine varieties and let $\varphi : X \to Y$ be a regular map. We say that $\varphi$ is **finite** if $\mathcal{O}(X)$ is an integral extension of its subring $\varphi^*(\mathcal{O}(Y))$. If $X$ and $Y$ are algebraic sets, this agrees with the meaning in finite polynomial maps.

The following hold.

1. (Finite regular maps) Let $X$ and $Y$ be nonempty affine varieties and let $\varphi : X \to Y$ be a regular map.
   - (i) If $\alpha : X' \to X$ and $\beta : Y \to Y'$ are isomorphisms of affine varieties, then $\varphi$ is finite if and only if $\beta \circ \varphi \circ \alpha$ is finite.
   - (ii) If $\varphi$ is finite, then $\varphi$ is a closed map, and $\varphi^{-1}(\{q\})$ is a finite set for every $q \in Y$. If $\varphi$ is finite and has dense image, then $\varphi$ is surjective.
   - (iii) If $\varphi$ is finite and $Z$ is a nonempty closed subset of $X$, then $\dim \varphi(Z) = \dim Z$. In particular $\dim X = \dim \varphi(X) \le \dim Y$, and if $\varphi$ is finite and surjective, then $\dim X = \dim Y$.
2. (Normalization) If $X$ is a nonempty affine variety, then there is an integer $d \ge 0$ for which there is a finite surjective regular map $X \to k^d$, and the only such $d$ is $\dim X$.
3. (Dimension of an image) Let $X$ and $Y$ be quasi-projective varieties with $X \ne \emptyset$ and let $\varphi : X \to Y$ be a regular map. If $Y'$ is the closure of $\varphi(X)$ in $Y$, then $\dim Y' \le \dim X$. In particular, if the image of $\varphi$ is dense in $Y$, then $\dim Y \le \dim X$.
4. (Products) If $X$ and $Y$ are nonempty quasi-projective varieties, then
   $$
   \dim (X \times Y) = \dim X + \dim Y .
   $$
   If $X_1, \dots, X_r$ and $Y_1, \dots, Y_s$ list the irreducible components of $X$ and $Y$ without repetition, then the sets $X_i \times Y_j$ ($1 \le i \le r$, $1 \le j \le s$) list the irreducible components of $X \times Y$ without repetition.
5. (Cones) If $X$ is a nonempty closed subset of $\mathbb{P}^n(k)$, then $\dim \operatorname{Cone}(X) = \dim X + 1$. The dimension of $\operatorname{Cone}(\emptyset) = \{0\}$ is $0$.
:::

## 직관

유한한 사상은 도형을 겹쳐 놓기만 합니다. 한 점 위에 놓이는 점이 유한 개이고, 가는 도중에 달아나는 점도 없습니다. 그래서 도형이 납작해지지 않고 차원이 그대로입니다. (2)는 이것을 자로 쓰는 방법입니다. 어떤 아핀 다양체든 $k^d$ 위에 유한 겹으로 펼칠 수 있는데, 어떻게 펼쳐도 $d$는 늘 같은 수이고 그것이 차원입니다.

아무 정칙사상이나 보면 도형이 찌그러질 수 있습니다. 평면을 직선으로 비추면 차원이 줄고, 상수함수는 무엇이든 한 점으로 보냅니다. 거꾸로 차원이 늘어나는 일은 없습니다. 곡선을 아무리 꼬아서 평면에 그려도 평면을 빽빽이 채우지는 못합니다. 연속이기만 한 함수가 아니라 식으로 적히는 사상이기 때문입니다. (3)의 증명은 짧습니다. 상이 조밀하면 상에 있는 함수들이 원래 도형의 함수 안으로 그대로 들어오므로, 대수적으로 독립인 함수의 개수가 늘 수 없습니다.

(4)는 직선과 직선을 곱하면 평면이 되는 것처럼 기대한 대로입니다. 두 도형을 각각 $k^a$와 $k^b$ 위에 유한 겹으로 펼치면 곱은 $k^{a+b}$ 위에 유한 겹으로 펼쳐집니다. (5)의 원뿔은 사영공간의 점마다 원점을 지나는 직선을 하나씩 붙인 것이므로 차원이 하나 늘어납니다. 이것은 뒤에서 사영공간의 문제를 아핀공간의 문제로 옮기는 통로가 됩니다.

## 증명

:::idea
(1)은 앞에서 증명한 유한 다항사상의 성질을 동형으로 옮긴 뒤, 정수적 확대가 크룰 차원을 바꾸지 않는다는 사실을 쓴다. (2)는 뇌터 정규화이다. (3)은 아핀 열린집합으로 줄여 당김이 단사임을 쓴다. (4)는 (2)와, 유한한 사상의 곱이 유한하다는 것에서 나온다. (5)는 원뿔에서 한 좌표가 $0$이 아닌 부분이 $(X \cap U_i) \times (k - \{0\})$과 동형임을 보고 (4)를 쓴다.
:::

:::hint
(3) $X$가 기약인 경우를 먼저 보세요. $Y'$의 아핀 열린집합 $V$와 그 역상에 포함되는 아핀 열린집합 $U$를 잡으면 $\mathcal{O}(V) \to \mathcal{O}(U)$는 단사입니다. 왜 그럴까요?
:::

:::hint
(4) $U \to k^a$와 $U' \to k^b$가 유한하고 전사이면 $U \times U' \to k^{a+b}$는 어떤가요?
:::

:::hint
(5) $v_i \ne 0$인 점 $v$는 점 $[v]$와 수 $v_i$로 정해집니다. 역함수를 적어 보세요.
:::

:::proof
**1의 증명.** 정칙사상 사이에서 $(\beta \circ \varphi \circ \alpha)^* = \alpha^* \circ \varphi^* \circ \beta^*$이고 $\alpha^*$와 $\beta^*$는 동형사상이다([[regular-map|정칙사상]]의 (1)의 (iv)). 따라서 $\alpha^* : \mathcal{O}(X) \to \mathcal{O}(X')$은 부분환 $\varphi^*(\mathcal{O}(Y))$를 부분환 $(\beta \circ \varphi \circ \alpha)^*(\mathcal{O}(Y'))$으로 옮기는 동형사상이다. 정수적이라는 것은 동형사상으로 옮겨지므로([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (6)) (i)이 성립한다. $X$와 $Y$가 대수적 집합이면 $\mathcal{O}(X) = k[X]$, $\mathcal{O}(Y) = k[Y]$이고([[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]의 (5)) 정칙사상은 다항사상과 같으므로(정칙사상의 (2)) 정의에 적은 것처럼 두 뜻이 같다.

(ii)와 (iii)의 결론은 동형사상으로 옮겨도 변하지 않는다. (i)에 의해 $X$와 $Y$를 동형인 대수적 집합으로 바꾸어도 된다. 그러면 (ii)는 [[finite-polynomial-map|유한 다항사상]]의 (1), (3), (4)이다. (iii)을 보이자. $\varphi(Z)$는 $Y$의 닫힌집합이고, $\varphi$를 $Z$에서 $\varphi(Z)$로의 함수로 본 $\psi$는 유한하고 전사이다(유한 다항사상의 (3), (2)의 (iii)). $R = \psi^*(k[\varphi(Z)])$라 하면 $\psi^*$는 단사이므로([[dominant-maps-and-closed-embeddings|상이 조밀한 다항사상과 닫힌 매장]]의 (2)) $R \cong k[\varphi(Z)]$이다. $k[Z]$는 $R$의 정수적 확대이고 극대 조건을 가지므로([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (2)의 (i)) 두 환의 [[krull-dimension|크룰 차원]]은 같다([[dimension-of-an-integral-extension|정수적 확대의 크룰 차원]]의 (2)). [[dimension-of-a-variety|다양체의 차원]]의 (1)에 의해
$$
\begin{aligned}
\dim Z &= \operatorname{kdim} k[Z] \\
&= \operatorname{kdim} k[\varphi(Z)] \\
&= \dim \varphi(Z)
\end{aligned}
$$
이다. 나머지는 $Z = X$인 경우와 다양체의 차원의 (4)이다.

**2의 증명.** 유한 다항사상의 (5)와 (1)의 (i)에 의해 유한하고 전사인 $X \to k^d$가 있다. (1)의 (iii)과 다양체의 차원의 (1)에 의해 그런 $d$는 $\dim k^d = \dim X$이다.

**3의 증명.** *기약인 경우.* $X$가 [[irreducible-topological-space|기약]]이라 하자. $\varphi$는 연속이므로 $\varphi(X)$와 $Y'$은 기약이다(기약인 위상공간의 (5), (3)). $V$가 $Y'$의 공집합이 아닌 아핀 열린집합이라 하자([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (2)의 (i)). $\varphi(X)$는 $Y'$에서 조밀하므로 $\varphi^{-1}(V)$는 $X$의 공집합이 아닌 열린집합이다. 여기에 포함되는 $X$의 공집합이 아닌 아핀 열린집합 $U$를 잡는다. $U$는 $X$에서 조밀하므로(기약인 위상공간의 (4)) $\varphi(U)$는 $\varphi(X)$에서, 따라서 $Y'$에서 조밀하고, $\varphi(U) \subseteq V$이므로 $V$에서도 조밀하다. $(\dagger)$

$\varphi$를 $U$에서 $V$로의 정칙사상으로 보고 $g \in \mathcal{O}(V)$, $\varphi^*(g) = 0$이라 하자. $g$의 영점 전체는 $V$의 닫힌집합이고(준사영 다양체의 정칙함수의 (4)의 (ii)) $\varphi(U)$를 포함하므로 $V$이다. 곧 $g = 0$이다. 따라서 $\varphi^* : \mathcal{O}(V) \to \mathcal{O}(U)$는 단사인 $k$-대수 준동형이고, 두 대수는 유한생성이므로
$$
\begin{aligned}
\dim V &= \operatorname{kdim} \mathcal{O}(V) \\
&\le \operatorname{kdim} \mathcal{O}(U) = \dim U
\end{aligned}
$$
이다([[dimension-and-algebraic-independence|유한생성 대수의 크룰 차원과 대수적 독립]]의 (4), 다양체의 차원의 (1)). 다양체의 차원의 (2)에 의해 $\dim Y' = \dim V$이고 $\dim X = \dim U$이다.

*일반의 경우.* $X_1, \dots, X_r$이 $X$의 기약 성분이면 $Y'$은 $\varphi(X_1), \dots, \varphi(X_r)$의 폐포의 합집합이다. 각 폐포의 차원은 $\dim X_i$ 이하이고 $\dim X_i \le \dim X$이므로 다양체의 차원의 (3)에 의해 $\dim Y' \le \dim X$이다.

**4의 증명.** *기약인 경우.* $X$와 $Y$가 기약이면 $X \times Y$도 기약이다([[segre-embedding-and-products|세그레 매장과 곱]]의 (5)). $U$와 $U'$이 $X$와 $Y$의 공집합이 아닌 아핀 열린집합이고 $a = \dim U = \dim X$, $b = \dim U' = \dim Y$라 하자. $U \times U'$은 $X \times Y$의 공집합이 아닌 열린집합이므로(세그레 매장과 곱의 (2)의 (iii)) $\dim (X \times Y) = \dim (U \times U')$이다. 곱은 동형으로 옮겨도 동형이므로(세그레 매장과 곱의 (3)의 (ii)) $U$와 $U'$이 대수적 집합이라 해도 된다. (2)에 의해 유한하고 전사인 $\lambda : U \to k^a$와 $\mu : U' \to k^b$가 있다. $\lambda \times \mu : U \times U' \to k^{a+b}$는 유한하고([[product-of-algebraic-sets|대수적 집합의 곱]]의 (7)) 전사이다. 대수적 집합의 곱과 준사영 다양체의 곱은 같으므로(세그레 매장과 곱의 (4)) (1)의 (iii)에 의해 $\dim (U \times U') = a + b$이다.

*일반의 경우.* $X_i \times Y_j$는 $X \times Y$의 기약인 닫힌집합이고(세그레 매장과 곱의 (2)의 (iii), (5)) 그 합집합은 $X \times Y$이다. $X_i \times Y_j \subseteq X_{i'} \times Y_{j'}$이면 두 인자가 공집합이 아니므로 $X_i \subseteq X_{i'}$이고 $Y_j \subseteq Y_{j'}$이며, 따라서 $i = i'$이고 $j = j'$이다. 그러므로 이것들은 $X \times Y$의 기약 성분 전체이다([[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)). $\dim (X_i \times Y_j) = \dim X_i + \dim Y_j$ 가운데 가장 큰 수는 $\dim X + \dim Y$이므로(다양체의 차원의 (3)) 등식을 얻는다.

**5의 증명.** *기약인 경우.* $X$가 기약이라 하자. $\operatorname{Cone}(X)$는 $k^{n+1}$의 기약인 대수적 집합이다([[homogeneous-coordinate-ring|동차 좌표환과 원뿔]]의 (1)의 (ii), (3)). $X$가 좌표조각 $U_i$와 만나는 $i$를 잡고([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (4)) $G = \{v \in \operatorname{Cone}(X) : v_i \ne 0\}$이라 하자. $G$는 $\operatorname{Cone}(X)$의 공집합이 아닌 열린집합이다. $v$를 $([v], v_i)$로 보내는 함수
$$
\theta : G \to (X \cap U_i) \times (k - \{0\})
$$
을 생각하자. $v$를 $[v] = [v_1 : \cdots : v_{n+1}]$로 보내는 함수는 좌표가 정칙함수이고 $v_i \ne 0$이므로 정칙사상이고(정칙사상의 (3)의 (나)), $v_i$는 정칙함수이다. 따라서 $\theta$는 정칙사상이다(세그레 매장과 곱의 (3)의 (i), 정칙사상의 (1)의 (ii)). $([w], t)$를 $j$째 좌표가 $t\,w_j w_i^{-1}$인 점으로 보내는 함수를 $\eta$라 하자. $[w]$를 $w_jw_i^{-1}$로 보내는 함수는 $X \cap U_i$의 정칙함수이고, 이것과 $t$를 사영으로 당긴 두 정칙함수의 곱이 $\eta$의 $j$째 좌표이다. 그러므로 $\eta$도 정칙사상이고(정칙사상의 (2)), 그 상은 $G$에 포함된다. $[t w_i^{-1}w] = [w]$이고 $i$째 좌표가 $t$이므로 $\theta \circ \eta$는 항등함수이고, $v_i \cdot v_j v_i^{-1} = v_j$이므로 $\eta \circ \theta$도 항등함수이다. 곧 $\theta$는 동형사상이다. $k - \{0\}$은 $k^1$의 열린집합이므로 $1$차원이고, 다양체의 차원의 (1), (2)와 (4)에 의해
$$
\begin{aligned}
&\dim \operatorname{Cone}(X) = \dim G \\
&\quad = \dim (X \cap U_i) + 1 \\
&\quad = \dim X + 1
\end{aligned}
$$
이다.

*일반의 경우.* $X_1, \dots, X_r$이 $X$의 기약 성분이면 $\operatorname{Cone}(X_1), \dots, \operatorname{Cone}(X_r)$은 $\operatorname{Cone}(X)$의 기약 성분이다(동차 좌표환과 원뿔의 (3)). 다양체의 차원의 (3)을 두 번 쓰면 된다. $\{0\}$은 유한집합이므로 $0$차원이다.
:::

## 예시와 반례

:::example[원뿔면 위에서 내려다보기]
$X = \mathbf{Z}(X_3^2 - X_1^2 - X_2^2) \subseteq k^3$에서 $(a, b, c)$를 $(a, b)$로 보내는 $\varphi : X \to k^2$은 유한하고 전사입니다. $X$의 셋째 좌표함수가 모닉 방정식 $T^2 - (x_1^2 + x_2^2) = 0$을 만족하고, $k$에는 언제나 제곱근이 있기 때문입니다. (1)의 (iii)에 의해 $\dim X = 2$입니다.
:::

:::example[원뿔곡선의 원뿔]
$E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2) \subseteq \mathbb{P}^2(k)$는 $\mathbb{P}^1(k)$와 동형이므로 $\dim E = 1$이고, (5)에 의해 $\operatorname{Cone}(E) = \{(x, y, z) \in k^3 : xz = y^2\}$은 $2$차원입니다. $\operatorname{Cone}(\mathbb{P}^n(k)) = k^{n+1}$에서도 $n + 1$이 나옵니다.
:::

:::counterexample[유한하지 않아도 차원이 같은 전사]
$V = \mathbf{Z}(X_1(X_1X_2 - 1)) \subseteq k^2$은 $X_2$축과 쌍곡선의 합집합이고 $\dim V = 1$입니다. 첫째 좌표로 가는 $V \to k^1$은 전사이지만 $0$의 역상이 $X_2$축 전체이므로 (1)의 (ii)에 의해 유한하지 않습니다. 두 다양체의 차원이 같고 사상이 전사여도 유한하다고 할 수는 없습니다.
:::

:::counterexample[상의 차원은 줄 수 있다]
(3)의 부등식은 등식이 아닐 수 있습니다. $(a, b)$를 $a$로 보내는 $k^2 \to k^1$은 전사이고 차원은 $2$에서 $1$로 줍니다. 상수함수 $k^2 \to k^2$의 상은 한 점이므로 $0$차원입니다.
:::

## 확인 질문

:::check[m < n 이면 정칙사상 k^m → k^n 은 전사일 수 있는가?]
없습니다. 전사이면 상이 조밀하므로 (3)에 의해 $n \le m$입니다. 실은 상이 조밀한 것조차 없습니다.
:::

:::check[P¹(k) × P¹(k) × P¹(k) 의 차원은 얼마인가?]
$3$입니다. (4)를 두 번 쓰면 $\dim \mathbb{P}^1(k) + \dim \mathbb{P}^1(k) + \dim \mathbb{P}^1(k) = 3$입니다.
:::
