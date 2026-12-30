---
title: 올의 차원
title_en: Dimension of Fibres
aliases: [정칙사상의 올, 섬유의 차원, 올의 차원 정리, 단사인 정칙사상과 차원, dimension of fibers, fibre dimension theorem, fiber of a regular map]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "14D06"]
level: undergrad
summary: 기약인 두 다양체 사이의 상이 조밀한 정칙사상에서, 공집합이 아닌 올의 모든 성분은 차원이 두 다양체의 차원의 차 이상이고, 아래쪽의 어떤 공집합이 아닌 열린집합 위에서는 정확히 그 차이다. 그래서 올이 유한집합인 점이 하나라도 있으면 두 다양체의 차원이 같고, 올의 차원으로 위쪽 다양체의 차원을 잴 수 있다.
requires: [algebraically-closed-field, integral-domain, dense-subset, irreducible-topological-space, irreducible-components-of-a-space, finite-polynomial-map, polynomial-map-examples, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, segre-embedding-and-products, dimension-of-a-variety, dimension-of-products-and-finite-maps, hypersurface-sections, image-of-a-dominant-map-contains-an-open-set]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 The dimension formula, Lemma 02IJ, algebra.tex:27537–27614; 절 Dimension of fibres, Definition 00QD, Lemma 00QH, algebra.tex:31158–31345"
    checked: original
    note: "02IJ 는 뇌터 정역의 유한생성 확대에서 위와 아래의 소 아이디얼의 높이를 초월차수의 차로 견주는 부등식이고, 바탕이 보편적으로 사슬 조건을 만족하면 등식이다. 00QD 는 올의 점에서의 차원을 상대 차원으로 정하고, 00QH 는 그 수가 n 이하인 점의 근방에서도 n 이하임을 보인다. 이 항목의 (1)과 (2)는 다양체에서 같은 주제를 다루지만 이 보조정리들을 쓰지 않고, 식의 개수와 차원, 곱 위에 유한하게 놓기로 증명한다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Example 1.28 (p.10)"
    checked: original
    note: "출처는 한 점의 부풀리기를 좌표조각에서 (U, V) 를 (V, UV) 로 보내는 사상으로 적고, 예외곡선의 식을 V = 0 으로 적는다. (5)의 사상은 변수의 순서만 다르고, 예외곡선은 원점 위의 올이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. 준사영 다양체는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 정칙사상은 [[regular-map|정칙사상]], $\dim$은 [[dimension-of-a-variety|다양체의 차원]]의 것이다. 기약은 [[irreducible-topological-space|기약인 위상공간]]의 것이고, 성분은 [[irreducible-components-of-a-space|기약 성분]]을 뜻한다.

**올.** $\varphi : X \to Y$가 준사영 다양체의 정칙사상이고 $y \in Y$일 때 $\varphi^{-1}(y) = \{x \in X : \varphi(x) = y\}$를 $y$ 위의 **올**(fibre)이라 한다. [[finite-polynomial-map|유한 다항사상]]에서 섬유라 부른 것과 같다. $\{y\}$가 $Y$에서 닫혀 있으므로 올은 $X$의 닫힌집합이고 준사영 다양체이다.

다음이 성립한다. (1)–(3)에서 $X$와 $Y$는 기약인 준사영 다양체이고 $\varphi : X \to Y$는 상이 $Y$에서 [[dense-subset|조밀한]] 정칙사상이며 $r = \dim X - \dim Y$이다. 이때 $r \ge 0$이다.

1. (모든 올) $y \in \varphi(X)$이면 $\varphi^{-1}(y)$의 모든 성분의 차원은 $r$ 이상이다.
2. (열린집합 위의 올) $U \subseteq \varphi(X)$이고 공집합이 아닌 $Y$의 열린집합 $U$가 있어, 모든 $y \in U$에서 $\varphi^{-1}(y)$의 모든 성분의 차원이 정확히 $r$이다.
3. (차원의 비교) $y \in \varphi(X)$이고 $\varphi^{-1}(y)$에 차원이 $d$인 성분이 있으면 $\dim X \le \dim Y + d$이다. 특히 $\varphi^{-1}(y)$가 공집합이 아닌 유한집합인 $y \in Y$가 하나라도 있으면 $\dim X = \dim Y$이다. $\varphi$가 단사이면 $\dim X = \dim Y$이다. $d$가 $0$ 이상인 정수이고 모든 $y \in \varphi(X)$에서 $\dim \varphi^{-1}(y) = d$이면 $\dim X = \dim Y + d$이다.
4. (기약이 아니어도 되는 부등식) $X$와 $Y$가 기약이라고 가정하지 않은 준사영 다양체이고 $X \ne \emptyset$이며 $\varphi : X \to Y$가 정칙사상이고 $d \ge 0$이 정수라 하자. 모든 $y \in \varphi(X)$에서 $\dim \varphi^{-1}(y) \le d$이면 $\dim X \le \dim Y + d$이다.
5. (올의 차원이 뛰는 예) $\varphi : k^2 \to k^2$이 $(a, b)$를 $(a, ab)$로 보낸다고 하자. 상은 조밀하고 $r = 0$이다. $\varphi^{-1}((0, 0))$은 $1$차원이고, $a \ne 0$이면 $\varphi^{-1}((a, c))$는 한 점이며, $c \ne 0$이면 $\varphi^{-1}((0, c))$는 공집합이다.
:::

:::english
Let $k$ be an algebraically closed field. Quasi-projective varieties are those of regular functions on quasi-projective varieties, regular maps those of regular maps, and $\dim$ that of the dimension of a variety. Irreducibility is that of irreducible topological spaces, and "component" means irreducible component.

**Fibres.** Let $\varphi : X \to Y$ be a regular map of quasi-projective varieties and $y \in Y$. The set $\varphi^{-1}(y) = \{x \in X : \varphi(x) = y\}$ is called the **fibre** over $y$. This is the same notion as in finite polynomial maps. Since $\{y\}$ is closed in $Y$, a fibre is a closed subset of $X$ and a quasi-projective variety.

The following hold. In (1)–(3), $X$ and $Y$ are irreducible quasi-projective varieties, $\varphi : X \to Y$ is a regular map whose image is dense in $Y$, and $r = \dim X - \dim Y$. Then $r \ge 0$.

1. (All fibres) If $y \in \varphi(X)$, then every component of $\varphi^{-1}(y)$ has dimension at least $r$.
2. (Fibres over an open set) There is a nonempty open subset $U$ of $Y$ with $U \subseteq \varphi(X)$ such that, for all $y \in U$, every component of $\varphi^{-1}(y)$ has dimension exactly $r$.
3. (Comparing dimensions) If $y \in \varphi(X)$ and $\varphi^{-1}(y)$ has a component of dimension $d$, then $\dim X \le \dim Y + d$. In particular, if there is even one $y \in Y$ for which $\varphi^{-1}(y)$ is a nonempty finite set, then $\dim X = \dim Y$. If $\varphi$ is injective, then $\dim X = \dim Y$. If $d \ge 0$ is an integer and $\dim \varphi^{-1}(y) = d$ for all $y \in \varphi(X)$, then $\dim X = \dim Y + d$.
4. (An inequality without irreducibility) Let $X$ and $Y$ be quasi-projective varieties, not assumed irreducible, with $X \ne \emptyset$, let $\varphi : X \to Y$ be a regular map, and let $d \ge 0$ be an integer. If $\dim \varphi^{-1}(y) \le d$ for all $y \in \varphi(X)$, then $\dim X \le \dim Y + d$.
5. (An example where the dimension jumps) Let $\varphi : k^2 \to k^2$ send $(a, b)$ to $(a, ab)$. The image is dense and $r = 0$. The fibre $\varphi^{-1}((0, 0))$ has dimension $1$; if $a \ne 0$, then $\varphi^{-1}((a, c))$ is a single point; and if $c \ne 0$, then $\varphi^{-1}((0, c))$ is empty.
:::

## 직관

선형사상에는 차원 공식이 있습니다. 출발하는 공간의 차원은 상의 차원과 핵의 차원의 합이고, 상에 있는 점의 역상은 모두 핵을 평행이동한 것이므로 차원이 같습니다. 정칙사상에서도 이 공식이 거의 그대로 성립합니다. 다만 역상의 크기가 점마다 조금씩 다를 수 있습니다. 이 항목은 얼마나 다를 수 있는지를 말합니다.

$X$를 $Y$ 위에 쌓인 올들의 더미로 봅시다. (2)는 $Y$의 대부분의 점 위에서 올의 차원이 $\dim X - \dim Y$라는 것이고, (1)은 나머지 점에서 올이 비어 있거나 더 커질 수는 있어도, 비지 않은 채 더 작아지지는 않는다는 것입니다. (5)의 사상이 그 모습을 보여 줍니다. 거의 모든 점 위에는 점이 하나 있는데, 원점 위에서만 직선 하나가 통째로 놓입니다.

(1)이 성립하는 까닭은 식의 개수입니다. $Y$가 $e$차원이고 $y$가 $Y$의 점이면, $y$ 둘레의 아핀 조각에서는 유한 개의 점을 덤으로 허락할 때 $y$를 식 $e$개로 적을 수 있습니다. 그 식들을 $X$로 당기면 올은 식 $e$개로 잘린 집합의 한 부분이 되고, 식 $e$개는 차원을 $e$보다 많이 줄이지 못합니다.

(3)은 실제로 가장 자주 쓰는 꼴입니다. 기약인 다양체의 차원을 구하고 싶을 때, 차원을 아는 곳으로 상이 조밀한 사상을 하나 만들고 비지 않은 올 하나의 차원을 구하면 위쪽 한계가 나옵니다. 올을 전부 살필 필요가 없습니다.

## 증명

:::idea
(1)은 $Y$를 아핀으로 줄이고 $Y$를 $k^e$ 위에 유한하게 놓아, 올을 식 $e$개로 자른 집합의 열린 부분으로 본다. (2)는 $X$를 유한 개의 아핀 열린집합으로 덮고, 저마다 곱 위에 유한하게 놓이는 곳을 모두 겹친다. (3)은 (1)과 (2)에서 바로 나오고, (4)는 차원이 가장 큰 성분에 (3)을 쓴다.
:::

:::hint
(1) $e = \dim Y$이고 $\pi : Y \to k^e$가 유한하고 전사이면, $\pi(\varphi(x)) = \pi(y)$는 $x$에 관한 식 몇 개인가요? 이 식의 해는 $\varphi^{-1}(y)$보다 얼마나 큰가요?
:::

:::hint
(2) $\psi : X' \to D \times k^r$이 유한하고 첫째 성분이 $\varphi$이면, $\varphi^{-1}(y) \cap X'$은 $\psi$에 의해 어디로 가나요?
:::

:::proof
$r \ge 0$인 것은 [[dimension-of-products-and-finite-maps|유한 다항사상과 곱의 차원]]의 (3)이다. 다음을 되풀이해 쓴다: $T$가 준사영 다양체 $E$의 성분이고 $G$가 $T \cap G \ne \emptyset$인 $E$의 열린집합이면 $T \cap G$는 $G$의 성분이고, $G$의 성분은 모두 이 꼴이며, $\dim (T \cap G) = \dim T$이다([[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (5), [[dimension-of-a-variety|다양체의 차원]]의 (2)). 이것을 $(\ast)$라 하자.

**1의 증명.** $y$를 품는 $Y$의 아핀 열린집합 $Y'$을 잡고([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (2)의 (i)) $X' = \varphi^{-1}(Y')$이라 하자. $X'$은 $\varphi^{-1}(y)$를 포함하는 $X$의 공집합이 아닌 열린집합이므로 기약이고, $\dim X' = \dim X$, $\dim Y' = \dim Y$이다. $e = \dim Y$라 하면 유한하고 전사인 정칙사상 $\pi : Y' \to k^e$가 있다(유한 다항사상과 곱의 차원의 (2)). $w = \pi(y)$라 하자. $\pi^{-1}(\{w\})$는 유한집합이고(같은 항목의 (1)의 (ii)) $y$를 원소로 갖는다. $E = (\pi \circ \varphi)^{-1}(\{w\}) \subseteq X'$이라 하자.

$E$는 $X'$에서 $e$개의 정칙함수 $\pi_1 \circ \varphi - w_1, \dots, \pi_e \circ \varphi - w_e$의 공통 영점이고 공집합이 아니다. 여기서 $\pi_j$는 $\pi$의 좌표이다. [[hypersurface-sections|방정식의 개수와 차원]]의 (2)에 의해 $E$의 모든 성분의 차원은 $\dim X - e = r$ 이상이다.

$E$는 $y' \in \pi^{-1}(\{w\})$에 대한 올 $\varphi^{-1}(y')$들의 합집합이고, 이것들은 서로 만나지 않는 유한 개의 닫힌집합이다. 따라서 $\varphi^{-1}(y)$는 나머지의 합집합의 여집합으로서 $E$의 열린집합이다. $(\ast)$에 의해 $\varphi^{-1}(y)$의 성분은 모두 $E$의 성분 $T$에 대한 $T \cap \varphi^{-1}(y)$이고 차원이 $\dim T \ge r$이다.

**2의 증명.** *아래쪽을 아핀으로.* $V$가 $Y$의 공집합이 아닌 아핀 열린집합이라 하자. $\varphi^{-1}(V)$는 $X$의 공집합이 아닌 열린집합이고, $V$의 점 위의 올은 $\varphi$를 $\varphi^{-1}(V) \to V$로 보아도 그대로이다. 이 사상의 상은 $\varphi(X) \cap V$이고, $\varphi(X)$가 $Y$에서 조밀하고 $V$가 열려 있으므로 $V$에서 조밀하다. $V$의 공집합이 아닌 열린집합은 $Y$의 열린집합이고 차원의 차도 $r$로 같다. 따라서 $X$와 $Y$를 $\varphi^{-1}(V)$와 $V$로 바꾸어 $Y$가 아핀이라 해도 된다.

*위쪽을 덮기.* $X$는 유한 개의 공집합이 아닌 아핀 열린집합 $X_1, \dots, X_l$의 합집합이다(조밀한 집합에서 같은 정칙사상과 아핀 열린집합의 (2)의 (i)). $X_i$는 기약이고 $X$에서 조밀하므로([[irreducible-topological-space|기약인 위상공간]]의 (4)) $\varphi(X_i)$는 $\varphi(X)$에서, 따라서 $Y$에서 조밀하다. $\dim X_i = \dim X$이다. [[image-of-a-dominant-map-contains-an-open-set|상이 조밀한 정칙사상의 상]]의 (1)에 의해, $1 \le i \le l$인 $i$마다 $0$이 아닌 $b_i \in \mathcal{O}(Y)$와, 첫째 성분이 $\varphi$인 유한하고 전사인 정칙사상
$$
\begin{aligned}
&\psi_i : X_i \cap \varphi^{-1}(D_Y(b_i)) \\
&\qquad \to D_Y(b_i) \times k^r
\end{aligned}
$$
이 있다. $\mathcal{O}(Y)$는 [[integral-domain|정역]]이므로(조밀한 집합에서 같은 정칙사상과 아핀 열린집합의 (3)) $b = b_1 \cdots b_l \ne 0$이고, $U = D_Y(b)$는 $Y$의 공집합이 아닌 열린집합이다. $U \subseteq D_Y(b_1)$이고 $\psi_1$이 전사이므로 $U \subseteq \varphi(X)$이다.

*올의 성분.* $y \in U$이고 $T$가 $\varphi^{-1}(y)$의 성분이라 하자. $T \cap X_i \ne \emptyset$인 $i$를 잡는다. $T' = T \cap X_i$는 $\psi_i$의 정의역의 닫힌집합이다. $y \in D_Y(b_i)$이므로 $T' \subseteq X_i \cap \varphi^{-1}(D_Y(b_i))$이고, $T$는 $X$의 닫힌집합인 올에서 닫혀 있기 때문이다. $\psi_i(T') \subseteq \{y\} \times k^r$이므로 유한 다항사상과 곱의 차원의 (1)의 (iii)과 다양체의 차원의 (4), (1), [[segre-embedding-and-products|세그레 매장과 곱]]의 (3)의 (iii)에 의해
$$
\begin{aligned}
\dim T' &= \dim \psi_i(T') \\
&\le \dim (\{y\} \times k^r) = r
\end{aligned}
$$
이다. $(\ast)$에 의해 $\dim T = \dim T' \le r$이고, (1)에 의해 $\dim T \ge r$이다.

**3의 증명.** (1)에 의해 $r \le d$, 곧 $\dim X \le \dim Y + d$이다. $\varphi^{-1}(y)$가 공집합이 아닌 유한집합이면 성분은 한 점이므로 $d = 0$으로 두어 $\dim X \le \dim Y$이고, $r \ge 0$이므로 등식이다. $\varphi$가 단사이면 $y \in \varphi(X)$의 올은 한 점이고 $\varphi(X) \ne \emptyset$이다. 모든 $y \in \varphi(X)$에서 $\dim \varphi^{-1}(y) = d$이면 (2)의 $U$의 점 $y$를 잡아 $d = r$을 얻는다.

**4의 증명.** $X_1$이 $X$의 성분 가운데 차원이 $\dim X$인 것이고(다양체의 차원의 (3)) $C$가 $\varphi(X_1)$의 $Y$에서의 폐포라 하자. $C$는 기약이고(기약인 위상공간의 (5), (3)) $\varphi$를 $X_1$에서 $C$로의 사상으로 본 $\varphi_1$의 상은 조밀하다. $y \in \varphi_1(X_1)$을 하나 잡으면 $\varphi_1^{-1}(y) \subseteq \varphi^{-1}(y)$이므로 $\varphi_1^{-1}(y)$의 성분의 차원은 $d$ 이하이다(다양체의 차원의 (4)). (3)에 의해 $\dim X = \dim X_1 \le \dim C + d \le \dim Y + d$이다.

**5의 증명.** 상이 조밀한 것은 [[polynomial-map-examples|다항사상의 예]]의 (4)이고 $r = 2 - 2 = 0$이다. $\varphi((x, y)) = (0, 0)$인 것은 정확히 $x = 0$일 때이므로 올은 $\{0\} \times k$이고 $k^1$과 동형이다. $a \ne 0$이면 $\varphi((x, y)) = (a, c)$인 것은 정확히 $x = a$, $y = ca^{-1}$일 때이다. $c \ne 0$이면 $x = 0$이고 $xy = c$인 $(x, y)$는 없다.
:::

## 예시와 반례

:::example[평면에서 직선으로 가는 다항식]
$f \in k[X_1, X_2]$가 상수가 아니면 $f : k^2 \to k^1$은 전사입니다. $c \in k$이면 $f - c$도 상수가 아니므로 영점이 있기 때문입니다. $r = 1$이고, 올은 $f - c$의 영점이므로 [[hypersurface-sections|방정식의 개수와 차원]]의 (3)의 (i)에 의해 모든 성분이 $1$차원입니다. 이때는 (2)의 $U$를 $k^1$ 전체로 잡을 수 있습니다.
:::

:::example[점과 직선의 짝]
$I = \{([x], [u]) \in \mathbb{P}^2(k) \times \mathbb{P}^2(k) : u_1x_1 + u_2x_2 + u_3x_3 = 0\}$은 점과 그 점을 지나는 직선의 짝 전체입니다. 첫째 성분으로 가는 사상 $I \to \mathbb{P}^2(k)$는 전사이고, 올은 한 점을 지나는 직선 전체이므로 $\mathbb{P}^1(k)$와 동형입니다. (4)에 의해 $\dim I \le 2 + 1 = 3$입니다. 한편 $u_3x_3 \ne 0$인 곳에서 $x_3 = u_3 = 1$로 놓으면 $I$는 $k^4$에서 식 하나 $u_1x_1 + u_2x_2 + 1 = 0$으로 적히므로 $3$차원인 열린 부분을 갖습니다. 따라서 $\dim I = 3$입니다.
:::

:::counterexample[위쪽이 기약이 아닌 경우]
$X \subseteq k^3$이 평면 $\{x_3 = 0\}$과 직선 $\{x_1 = x_2 = 0\}$의 합집합이고 $\varphi : X \to k^1$이 $(a, b, c)$를 $c$로 보낸다고 합시다. 상은 $k^1$ 전체이고 $\dim X - \dim k^1 = 2 - 1 = 1$입니다. 그런데 $c \ne 0$이면 $\varphi^{-1}(c)$는 한 점 $(0, 0, c)$이므로 $0$차원입니다. (1)도 (2)도 (3)의 둘째 문장도 성립하지 않습니다. (4)의 부등식은 $d = 2$로 성립합니다. $0$ 위의 올이 평면이기 때문입니다.
:::

:::counterexample[상이 조밀하지 않은 경우]
$a$를 $(a, 0, 0)$으로 보내는 $k^1 \to k^3$에서 공집합이 아닌 올은 모두 한 점이지만 두 다양체의 차원은 다릅니다. (3)의 등식은 상이 조밀할 때의 말입니다. 상의 폐포인 직선을 도착하는 곳으로 삼으면 등식이 맞습니다.
:::

## 확인 질문

:::check[기약인 X 와 Y 사이의 상이 조밀한 정칙사상에서 올 하나가 두 점이면 dim X 와 dim Y 는 어떤 관계인가?]
같습니다. 두 점으로 된 올은 공집합이 아닌 유한집합이므로 (3)에 의해 $\dim X = \dim Y$입니다. 다른 올이 무엇이든 상관없습니다. (5)의 사상에는 $1$차원인 올도 있습니다.
:::

:::check[단사인 정칙사상 k² → k¹ 이 있는가?]
없습니다. 단사이면 공집합이 아닌 올이 모두 한 점이므로 (4)에서 $d = 0$으로 두어 $\dim k^2 \le \dim k^1$, 곧 $2 \le 1$이 되어 모순입니다.
:::
