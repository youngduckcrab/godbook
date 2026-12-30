---
title: 유한 다항사상
title_en: Finite Polynomial Maps
aliases: [유한 다항사상, 유한 사상, 유한 사상의 섬유, 유한 사상은 닫힌 사상이다, 뇌터 정규화의 기하, finite map, finite morphism, finite morphisms are closed, geometric Noether normalization]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "13B22"]
level: undergrad
summary: 좌표환이 당김의 상 위에서 정수적인 다항사상을 유한 다항사상이라 한다. 유한 다항사상은 점마다 역상이 유한집합이고, 대수적으로 닫힌 체 위에서는 닫힌집합을 닫힌집합으로 보낸다. 대수적 집합은 모두 어떤 kᵈ 위로 가는 전사인 유한 다항사상을 갖는다.
requires: [function, injective-surjective-bijective, finite-set, field, subring, ring-homomorphism, maximal-and-prime-ideals, algebraically-closed-field, factor-theorem-for-polynomials, polynomial-ring-in-several-variables, algebraic-set, finitely-generated-algebra, integral-element-over-a-ring, integral-closure-in-a-ring, lying-over-and-going-up, incomparability-in-integral-extensions, noether-normalization, interior-and-closure, homeomorphism, zariski-topology, coordinate-ring-of-an-algebraic-set, polynomial-map-between-algebraic-sets, dominant-maps-and-closed-embeddings]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Lemma 05DR (algebra.tex:7838–7857), Lemma 00GQ (algebra.tex:7741–7769), Lemma 00OY (algebra.tex:28042–28072)"
    checked: original
    note: "출처는 환의 스펙트럼으로 말한다. 05DR 은 유한 확대에서 소 아이디얼 위의 섬유가 유한하다는 것, 00GQ 는 정수적 확대에서 소 아이디얼마다 그 위에 소 아이디얼이 있다는 것, 00OY 는 체 위의 유한생성 대수의 뇌터 정규화이다. 이 항목은 이 사실들을 대수적 집합의 점으로 옮겨 말한다. (1)은 좌표가 만족하는 모닉 방정식의 근을 세는 증명이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $V$와 $W$가 공집합이 아닌 [[algebraic-set|대수적 집합]]이라 하자. 다항사상과 당김은 [[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 것, 상이 조밀하다는 말과 닫힌 매장은 [[dominant-maps-and-closed-embeddings|상이 조밀한 다항사상과 닫힌 매장]]의 것이다. 정수적 확대와 유한 확대는 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 것이고, 닫힌 사상은 [[homeomorphism|위상동형사상]]의 것, 뇌터 정규화는 [[noether-normalization|뇌터 정규화]]의 것이다.

**유한 다항사상.** 다항사상 $\varphi : V \to W$가 **유한**(finite)한 것은 정확히 [[coordinate-ring-of-an-algebraic-set|좌표환]] $k[V]$가 부분환 $\varphi^*(k[W])$의 정수적 확대일 때이다. $k[V]$는 유한생성 가환 $k$-대수이므로, 이것은 $k[V]$가 $\varphi^*(k[W])$의 유한 확대라는 말과 같다.

다음이 성립한다. (3)–(5)에서는 $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라고 가정한다.

1. (섬유) $\varphi : V \to W$가 유한하면 모든 $q \in W$에서 $\varphi^{-1}(\{q\})$는 유한집합이다.
2. (제한과 합성)
   - (i) 닫힌 매장은 유한하다. 특히 동형사상과, 공집합이 아닌 닫힌 부분집합의 포함함수는 유한하다.
   - (ii) $\varphi : V \to W$와 $\psi : W \to U$가 유한하면 $\psi \circ \varphi$도 유한하다.
   - (iii) $\varphi : V \to W$가 유한하고 $V' \subseteq V$가 공집합이 아닌 닫힌집합이며 $W'$이 $\varphi(V') \subseteq W'$인 $W$의 닫힌집합이면, $\varphi$를 $V'$에서 $W'$으로의 함수로 본 것도 유한하다.
3. (닫힌 사상) $\varphi : V \to W$가 유한하면 $\varphi$는 닫힌 사상이다. 특히 $\varphi(V)$는 $W$에서 닫혀 있다.
4. (전사) $\varphi : V \to W$가 유한하고 상이 조밀하면 $\varphi$는 전사이다.
5. (뇌터 정규화) $d \ge 0$이고 $\varphi : V \to k^d$가 좌표가 $\varphi_1, \dots, \varphi_d \in k[V]$인 다항사상이라 하자. $\varphi$가 유한하고 전사인 것은 정확히 $\varphi_1, \dots, \varphi_d$가 $k[V]$의 뇌터 정규화일 때이다. $V \subseteq k^n$이면 $0 \le d \le n$인 어떤 정수 $d$에서 유한하고 전사인 다항사상 $V \to k^d$가 있다.
:::

:::english
Let $k$ be a field and let $V$ and $W$ be nonempty algebraic sets. Polynomial maps and pullbacks are those of the item on polynomial maps; dense image and closed embeddings are those of the item on polynomial maps with dense image. Integral extensions and finite extensions are those of the item on integral elements, closed maps are those of the item on homeomorphisms, and Noether normalizations are those of the item on Noether normalization.

**Finite polynomial maps.** A polynomial map $\varphi : V \to W$ is **finite** if and only if the coordinate ring $k[V]$ is an integral extension of the subring $\varphi^*(k[W])$. Since $k[V]$ is a finitely generated commutative $k$-algebra, this is the same as saying that $k[V]$ is a finite extension of $\varphi^*(k[W])$.

The following hold. In (3)–(5) we assume that $k$ is an algebraically closed field.

1. (Fibers) If $\varphi : V \to W$ is finite, then $\varphi^{-1}(\{q\})$ is a finite set for every $q \in W$.
2. (Restriction and composition)
   - (i) A closed embedding is finite. In particular, isomorphisms and inclusions of nonempty closed subsets are finite.
   - (ii) If $\varphi : V \to W$ and $\psi : W \to U$ are finite, then $\psi \circ \varphi$ is finite.
   - (iii) If $\varphi : V \to W$ is finite, $V' \subseteq V$ is a nonempty closed subset and $W'$ is a closed subset of $W$ with $\varphi(V') \subseteq W'$, then $\varphi$ regarded as a function from $V'$ to $W'$ is finite.
3. (Closed maps) If $\varphi : V \to W$ is finite, then $\varphi$ is a closed map. In particular, $\varphi(V)$ is closed in $W$.
4. (Surjectivity) If $\varphi : V \to W$ is finite and has dense image, then $\varphi$ is surjective.
5. (Noether normalization) Let $d \ge 0$ and let $\varphi : V \to k^d$ be the polynomial map with coordinates $\varphi_1, \dots, \varphi_d \in k[V]$. Then $\varphi$ is finite and surjective if and only if $\varphi_1, \dots, \varphi_d$ is a Noether normalization of $k[V]$. If $V \subseteq k^n$, then for some integer $d$ with $0 \le d \le n$ there is a finite surjective polynomial map $V \to k^d$.
:::

## 직관

여러 층으로 된 주차장을 위에서 내려다본다고 합시다. 바닥의 자리마다 그 위에 놓인 차는 많아야 층의 수만큼입니다. 자리를 조금씩 옮겨 가도 차가 갑자기 하늘 끝으로 사라지지 않습니다. 유한 다항사상이 이런 모양입니다.

"층의 수"는 방정식에서 나옵니다. $V$의 좌표 $x$가 $W$의 함수를 계수로 하는 모닉 방정식 $x^D + a_{D-1}x^{D-1} + \cdots + a_0 = 0$을 만족하면, $W$의 점 $q$를 고를 때마다 $x$는 차수가 $D$인 다항식의 근이므로 후보가 $D$개 이하입니다. 맨 앞의 계수가 $1$이라는 것이 중요합니다. 쌍곡선 $xy = 1$을 $x$축에 내려다보면 $y$가 만족하는 방정식은 $x \cdot y - 1 = 0$이고, $x = 0$에서 맨 앞의 계수가 사라지면서 점이 하늘로 달아납니다. 그래서 $x = 0$ 위에 점이 없습니다. 모닉 방정식에서는 이런 일이 없고, 그것이 (3)과 (4)입니다.

(5)는 모든 대수적 집합을 이런 주차장으로 볼 수 있다는 말입니다. 바닥은 언제나 평평한 $k^d$로 잡을 수 있습니다.

## 증명

:::idea
(1)은 좌표마다 모닉 방정식의 근을 센다. (4)는 $W$의 점을 극대 아이디얼로 읽고 누워 있기로 그 위의 소 아이디얼을 얻은 뒤, 비교 불가능성으로 그것이 극대임을, 영점정리로 그것이 점임을 안다. (3)은 닫힌집합을 상의 폐포로 보내는 사상에 (4)를 쓴다.
:::

:::hint
(3) $V'$이 $V$의 닫힌집합이면 $\varphi$를 $V'$에서 $\overline{\varphi(V')}$로 가는 사상으로 볼 수 있습니다. 이 사상은 어떤 두 성질을 갖나요?
:::

:::proof
$R = \varphi^*(k[W])$로 쓴다. 정의에 적은 두 말이 같은 것을 먼저 보자. $k[V]$는 좌표함수 $x_1, \dots, x_n$으로 생성되므로 $k[V] = R[x_1, \dots, x_n]$이고, $x_i$가 모두 $R$ 위에서 정수적이면 $k[V]$는 $R$의 유한 확대이다([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)). 유한 확대는 정수적 확대이다(그 항목의 (3)의 (i)). 따라서 $\varphi$가 유한한 것은 $x_1, \dots, x_n$이 모두 $R$ 위에서 정수적인 것과도 같다. $(\dagger)$

**1의 증명.** $1 \le i \le n$이라 하자. $x_i$는 $R$ 위에서 정수적이므로 정수 $D \ge 1$과 $a_0, \dots, a_{D-1} \in k[W]$가 있어 $x_i^D + \sum_{e=0}^{D-1} \varphi^*(a_e)\, x_i^e = 0$이다. $\varphi(p) = q$인 $p \in V$에서 값을 읽으면, $p$의 $i$번째 좌표 $p_i$는
$$
T^D + \sum_{e=0}^{D-1} a_e(q)\, T^e \in k[T]
$$
의 근이다. $a_0, \dots, a_{D-1}$을 한 번 골라 두면 이 다항식은 $q$로 정해지고 $k$ 안의 근은 $D$개 이하이다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)). 따라서 $\varphi^{-1}(\{q\})$의 점의 좌표마다 가능한 값이 유한 개이고, $\varphi^{-1}(\{q\})$는 유한집합이다.

**2의 증명.** (i) 닫힌 매장이면 $\varphi^*$가 전사이므로([[dominant-maps-and-closed-embeddings|상이 조밀한 다항사상과 닫힌 매장]]의 (4)) $R = k[V]$이다. 동형사상의 당김은 전단사이고, 포함함수의 당김은 제한이며 전사이다([[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (4), (6), [[coordinate-ring-of-an-algebraic-set|좌표환]]의 (4)).

(ii) $S = \psi^*(k[U])$라 하자. $k[W]$의 원소는 $S$ 위에서 정수적이므로 $R$의 원소는 $\varphi^*(S)$ 위에서 정수적이다(환 위에서 정수적인 원소의 (6)). $k[V]$는 $R$의 정수적 확대이므로 $k[V]$는 $\varphi^*(S) = (\psi \circ \varphi)^*(k[U])$의 정수적 확대이다([[integral-closure-in-a-ring|정수적 폐포]]의 (2)의 (ii)).

(iii) $\varphi$를 $V'$에서 $W'$으로의 함수로 본 것을 $\varphi'$이라 하고, 제한 $k[V] \to k[V']$을 $\rho$라 하자. $h \in k[W]$이면 $\rho(\varphi^*(h)) = \varphi'^*(h|_{W'})$이므로 $\rho(R) \subseteq \varphi'^*(k[W'])$이다. $k[V]$의 원소는 $R$ 위에서 정수적이고 $\rho$는 전사이므로, $k[V']$의 원소는 모두 $\varphi'^*(k[W'])$ 위에서 정수적이다(환 위에서 정수적인 원소의 (6)).

**4의 증명.** (3)보다 먼저 증명한다. $\varphi$의 상이 조밀하므로 $\varphi^*$는 단사이고(상이 조밀한 다항사상과 닫힌 매장의 (2)), $\varphi^*$는 $k[W]$에서 $R$로의 동형사상이다. $q \in W$라 하자. $\mathfrak{m}_q$는 $k[W]$의 극대 아이디얼이므로 $M = \varphi^*(\mathfrak{m}_q)$는 $R$의 극대 아이디얼이다. $k[V]$는 극대 조건을 가지므로(좌표환의 (2)의 (i)) $Q \cap R = M$인 $k[V]$의 소 아이디얼 $Q$가 있고([[lying-over-and-going-up|누워 있기와 올라가기]]의 (2)), $Q$는 극대 아이디얼이다([[incomparability-in-integral-extensions|정수적 확대에서의 비교 불가능성]]의 (3)). 좌표환의 (5)의 (iii)에 의해 $Q = \mathfrak{m}_p$인 $p \in V$가 있다. 그러면
$$
\begin{aligned}
&(\varphi^*)^{-1}(\mathfrak{m}_p) \\
&\quad = (\varphi^*)^{-1}(\mathfrak{m}_p \cap R) \\
&\quad = (\varphi^*)^{-1}(M) = \mathfrak{m}_q
\end{aligned}
$$
이므로 $\varphi(p) = q$이다(다항사상과 좌표환의 당김의 (5)).

**3의 증명.** $V'$이 $V$의 닫힌집합이라 하자. $V' = \emptyset$이면 상은 $\emptyset$이다. $V' \ne \emptyset$이면 $W' = \overline{\varphi(V')}$라 하고 $\varphi$를 $V'$에서 $W'$으로의 함수로 본 것을 $\varphi'$이라 하자. $\varphi'$은 (2)의 (iii)에 의해 유한하고, 상이 $W'$에서 조밀하다. (4)를 $\varphi'$에 쓰면 $\varphi(V') = W'$이고, 이것은 $W$에서 닫혀 있다.

**5의 증명.** $k$는 무한집합이므로([[algebraically-closed-field|대수적으로 닫힌 체]]의 (4)) $k[k^d]$는 다항식환 $k[Y_1, \dots, Y_d]$이고(좌표환의 (2)의 (iv)), $\varphi^*$는 $f$를 $f(\varphi_1, \dots, \varphi_d)$로 보낸다(다항사상과 좌표환의 당김의 (1)). 그러므로 $\varphi_1, \dots, \varphi_d$가 뇌터 정규화라는 것은 $\varphi^*$가 단사이고 $k[V]$가 $\varphi^*(k[k^d])$의 유한 확대라는 말, 곧 $\varphi$의 상이 조밀하고 $\varphi$가 유한하다는 말이다. $\varphi$가 유한할 때 상이 조밀한 것과 전사인 것은 (4)에 의해 같다. $V \subseteq k^n$이면 $k[V]$는 원소 $n$개로 생성되므로 길이가 $n$ 이하인 뇌터 정규화가 있다([[noether-normalization|뇌터 정규화]]의 (1)).
:::

## 예시와 반례

:::example[제곱하는 사상]
$k$가 대수적으로 닫힌 체이고 $\varphi : k^1 \to k^1$이 $t$를 $t^2$으로 보낸다고 합시다. $\varphi^*(k[Y]) = k[T^2]$이고 $T$는 모닉 방정식 $U^2 - T^2 = 0$의 $U$에 넣으면 성립하므로 $\varphi$는 유한합니다. $q$의 역상은 $q$의 제곱근 전체이고, 표수가 $2$가 아니면 $q \ne 0$에서 점이 둘, $q = 0$에서 하나입니다.
:::

:::example[쌍곡선을 비스듬히 내려다보기]
$k$가 대수적으로 닫힌 체이고 $V = \mathbf{Z}(XY - 1) \subseteq k^2$이라 합시다. $(a, b)$를 $a + b$로 보내는 $\varphi : V \to k^1$은 유한하고 전사입니다. $s = x + y$라 하면 $x^2 - sx + 1 = x(x - s) + 1 = -xy + 1 = 0$이므로 $x$가 $k[s]$ 위에서 정수적이고, $y = s - x$도 그렇습니다. $k[V]$는 유한차원이 아니므로 $s$는 $k$ 위의 $0$이 아닌 다항식의 근이 아니고, $s$는 $k[V]$의 뇌터 정규화입니다.
:::

:::counterexample[섬유가 모두 유한집합이지만 유한하지 않은 사상]
$k$가 대수적으로 닫힌 체이고 같은 $V = \mathbf{Z}(XY - 1)$에서 $(a, b)$를 $a$로 보내는 $\pi : V \to k^1$을 봅시다. $a \ne 0$의 역상은 $(a, a^{-1})$ 하나이고 $0$의 역상은 공집합입니다. $\pi(V)$는 $k^1$에서 원점을 뺀 것이고 닫혀 있지 않으므로 (3)에 의해 $\pi$는 유한하지 않습니다. (1)의 역은 성립하지 않습니다.
:::

:::counterexample[실수 위에서 유한하고 상이 조밀하지만 전사가 아닌 사상]
$k = \mathbb{R}$일 때 $t$를 $t^2$으로 보내는 $\mathbb{R}^1 \to \mathbb{R}^1$은 유한하고 상이 무한집합이므로 조밀하지만, $-1$은 상에 속하지 않습니다. 상은 $0$ 이상인 실수 전체이고 닫힌집합도 아닙니다. (3)과 (4)에서 $k$가 대수적으로 닫혀 있다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[V 가 유한집합이면 V 에서 나가는 다항사상은 모두 유한한가?]
그렇습니다. $k[V]$는 $k$ 위에서 유한차원이므로 $k$의 유한 확대이고, $\varphi^*(k[W])$는 $k$를 품습니다. 모든 원소가 $k$ 위에서 정수적이므로 $\varphi^*(k[W])$ 위에서도 정수적입니다.
:::

:::check[k² 에서 k¹ 로 가는 첫째 좌표의 사영은 유한한가?]
유한하지 않습니다. $k$가 무한집합이면 한 점의 역상이 직선이고 무한집합이므로 (1)에 어긋납니다.
:::
