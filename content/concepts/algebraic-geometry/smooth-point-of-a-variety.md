---
title: 매끄러운 점
title_en: Smooth Points
aliases: [매끄러운 다양체, 다양체의 특이점, 비특이점, 점에서의 차원, 매끄러운 점의 야코비 판정법, smooth point of a variety, nonsingular point, smooth variety, singular point of a variety]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "14B05"]
level: undergrad
summary: 접공간의 차원은 그 점을 지나는 성분의 차원보다 작을 수 없고, 둘이 같은 점을 매끄러운 점이라 한다. 대수적 집합에서는 야코비 행렬의 계수로 판정한다. 아핀공간의 열린집합과 동형인 열린 근방을 갖는 점은 매끄럽다. 기약인 다양체의 매끄러운 점 전체는 열려 있고, 초곡면이거나 표수가 0 이면 공집합이 아니다.
requires: [field, algebraically-closed-field, characteristic-of-a-ring, frobenius-map, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, total-degree-and-homogeneous-polynomials, divisibility-in-integral-domains, formal-partial-derivatives, algebraic-set, vanishing-ideal, zariski-topology, dense-subset, irreducible-topological-space, irreducible-components-of-a-space, irreducible-algebraic-sets, krull-dimension, krull-height-theorem, dimension-over-a-field, basis-over-a-field, basis-extension-over-a-field, rank-nullity-over-a-field, rank-of-transpose-over-a-field, determinant-over-a-field, minors-of-a-matrix, birational-to-a-hypersurface, nonrational-cubic-curve, projective-space-over-a-field, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, segre-embedding-and-products, rational-maps-of-quasi-projective-varieties, dimension-of-a-variety, dimension-of-products-and-finite-maps, hypersurface-sections, tangent-space-of-a-variety]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.1절, Definition 1.1 뒤의 표기 (p.3). 1.2절, Definition 1.20 과 그 뒤의 문단 (p.7)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 출처는 기약인 X = V(f_1, …, f_s) ⊂ ℙⁿ 의 점을 좌표조각에서 야코비 행렬의 계수가 n − dim X 일 때 매끄럽다고 정한다. 이 항목은 접공간의 차원으로 정하고, 이 판정은 (2)가 된다. 출처는 p.3 에서 X = V(f_1, …, f_s) 라는 표기를 소멸 아이디얼 I(X) 의 생성원이 f_1, …, f_s 일 때 쓴다고 정하고, 이 정의에서도 그 표기를 쓴다. (2)의 (ii)가 이 경우이고, (2)의 (i)은 생성한다는 조건 없이 한쪽 방향만 말한다. 출처는 기약이 아닌 X 에서 두 성분 이상에 든 점을 특이점으로 정한다. 이 항목은 기약이 아니어도 접공간의 차원과 점에서의 차원을 견준다."
  - ref: stacks-project-algebra
    loc: "절 Dimension, 부등식과 Definition 00KU (algebra.tex:14606–14631)"
    checked: original
    note: "극대 조건을 갖는 국소환에서 크룰 차원이 𝔪/𝔪² 의 차원 이하이고, 등식이 성립하는 환을 regular local ring 이라 한다. (1)은 이 부등식을 점의 국소환에 쓴 것이고, 매끄러운 점은 그 국소환에서 등식이 성립하는 점이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. 준사영 다양체와 국소환 $\mathcal{O}_{X,p}$는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 동형은 [[regular-map|정칙사상]], 곱은 [[segre-embedding-and-products|세그레 매장과 곱]]의 것이다. $\mathbb{P}^N(k)$는 [[projective-space-over-a-field|체 위의 사영공간]]의 것이다. 접공간 $T_pX$는 [[tangent-space-of-a-variety|다양체의 접공간]], $\dim$은 [[dimension-of-a-variety|다양체의 차원]]의 것이고, 체 위의 행렬의 계수 $\operatorname{rank}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 것이다. $\operatorname{Van}$은 [[vanishing-ideal|점집합의 소멸 아이디얼]], $\mathbf{Z}$는 [[algebraic-set|대수적 집합]], 편도함수 $\partial_j$는 [[formal-partial-derivatives|형식적 편도함수]]의 것이다.

**점에서의 차원.** $X$가 준사영 다양체이고 $p \in X$일 때, $p$를 원소로 갖는 $X$의 [[irreducible-components-of-a-space|기약 성분]]의 차원 가운데 가장 큰 수를 $\dim_pX$로 쓴다. 다양체의 차원의 (6)의 (ii)에 의해 $\dim_pX = \operatorname{kdim} \mathcal{O}_{X,p}$이고, $X$가 기약이면 $\dim_pX = \dim X$이다.

**매끄러운 점.** $\dim_k T_pX = \dim_pX$일 때 $p$를 $X$의 **매끄러운 점**(smooth point)이라 하고, 그렇지 않을 때 $X$의 **특이점**(singular point)이라 한다. $X \ne \emptyset$이고 $X$의 모든 점이 매끄러운 점일 때 $X$가 **매끄럽다**(smooth)고 한다.

다음이 성립한다. $X$와 $Y$는 공집합이 아닌 준사영 다양체이다.

1. (부등식) 모든 $p \in X$에서 $\dim_k T_pX \ge \dim_pX$이다.
2. (야코비 판정법) $n, s \ge 1$이고 $V \subseteq k^n$이 대수적 집합이며 $p \in V$이고 $f_1, \dots, f_s \in \operatorname{Van}(V)$라 하자. $(i, j)$ 성분이 $\partial_jf_i(p)$인 $s \times n$ 행렬을 $J(p)$라 하자.
   - (i) $\operatorname{rank} J(p) \le n - \dim_pV$이다. 등식이 성립하면 $p$는 $V$의 매끄러운 점이고 $T_pV = \{v \in k^n : J(p)v = 0\}$이다.
   - (ii) $f_1, \dots, f_s$가 아이디얼 $\operatorname{Van}(V)$를 생성하면, $p$가 $V$의 매끄러운 점인 것은 정확히 $\operatorname{rank} J(p) = n - \dim_pV$일 때이다.
   - (iii) (식 하나) $f \in k[X_1, \dots, X_n]$이고 $\operatorname{Van}(V) = f\,k[X_1, \dots, X_n]$이며 $f \ne 0$이라 하자. 그러면 $\dim_pV = n - 1$이고, $p$가 $V$의 매끄러운 점인 것은 정확히 $\partial_1f(p), \dots, \partial_nf(p)$가 모두 $0$은 아닐 때이다.
3. (국소성)
   - (i) $U$가 $p \in U$인 $X$의 열린집합이면, $p$가 $X$의 매끄러운 점인 것은 정확히 $p$가 $U$의 매끄러운 점일 때이다. $\varphi : X \to Y$가 동형사상이면, $p$가 $X$의 매끄러운 점인 것은 정확히 $\varphi(p)$가 $Y$의 매끄러운 점일 때이고 $\dim_pX = \dim_{\varphi(p)}Y$이다.
   - (ii) $N \ge 0$이고 $p$를 품는 $X$의 열린집합 가운데 $k^N$의 열린집합과 동형인 것이 있으면, $p$는 $X$의 매끄러운 점이고 $\dim_pX = N$이다.
   - (iii) $X$가, 저마다 어떤 $N \ge 0$에 대한 $k^N$의 열린집합과 동형인 열린집합들의 합집합이면 $X$는 매끄럽다. 특히 $k^N$과 $\mathbb{P}^N(k)$는 매끄럽다.
4. (곱) $p \in X$, $q \in Y$이면 $\dim_{(p,q)}(X \times Y) = \dim_pX + \dim_qY$이다. $(p, q)$가 $X \times Y$의 매끄러운 점인 것은 정확히 $p$가 $X$의 매끄러운 점이고 $q$가 $Y$의 매끄러운 점일 때이다.
5. (열린 조건) $X$가 [[irreducible-topological-space|기약]]이면 $X$의 매끄러운 점 전체는 $X$의 열린집합이다.
6. (매끄러운 점이 있다)
   - (i) $n \ge 1$이고 $f \in k[X_1, \dots, X_n]$이 [[divisibility-in-integral-domains|기약원]]이면 $\mathbf{Z}(f)$의 매끄러운 점 전체는 $\mathbf{Z}(f)$의 공집합이 아닌 열린집합이다. $k$의 표수에는 조건이 없다.
   - (ii) $\operatorname{char} k = 0$이고 $X$가 기약이면 $X$의 매끄러운 점 전체는 $X$의 공집합이 아닌 열린집합이고 [[dense-subset|조밀]]하다.
:::

:::english
Let $k$ be an algebraically closed field. Quasi-projective varieties and the local ring $\mathcal{O}_{X,p}$ are those of regular functions on quasi-projective varieties, isomorphisms are those of regular maps, and products are those of the Segre embedding. $\mathbb{P}^N(k)$ is that of projective space over a field. The tangent space $T_pX$ is that of the tangent space of a variety, $\dim$ is the dimension of a variety, and the rank of a matrix over a field is that of the rank-nullity theorem over a field. $\operatorname{Van}$, $\mathbf{Z}$ and the partial derivatives $\partial_j$ are as in the respective entries.

**Dimension at a point.** Let $X$ be a quasi-projective variety and $p \in X$. The largest of the dimensions of the irreducible components of $X$ containing $p$ is written $\dim_pX$. By (6)(ii) of the dimension of a variety, $\dim_pX = \operatorname{kdim} \mathcal{O}_{X,p}$, and $\dim_pX = \dim X$ if $X$ is irreducible.

**Smooth points.** If $\dim_k T_pX = \dim_pX$, then $p$ is called a **smooth point** of $X$; otherwise it is called a **singular point** of $X$. If $X \ne \emptyset$ and every point of $X$ is a smooth point, $X$ is called **smooth**.

The following hold, where $X$ and $Y$ are nonempty quasi-projective varieties.

1. (Inequality) We have $\dim_k T_pX \ge \dim_pX$ for all $p \in X$.
2. (Jacobian criterion) Let $n, s \ge 1$, let $V \subseteq k^n$ be an algebraic set, $p \in V$, and $f_1, \dots, f_s \in \operatorname{Van}(V)$. Let $J(p)$ be the $s \times n$ matrix whose $(i, j)$ entry is $\partial_jf_i(p)$.
   - (i) We have $\operatorname{rank} J(p) \le n - \dim_pV$. If equality holds, then $p$ is a smooth point of $V$ and $T_pV = \{v \in k^n : J(p)v = 0\}$.
   - (ii) If $f_1, \dots, f_s$ generate the ideal $\operatorname{Van}(V)$, then $p$ is a smooth point of $V$ if and only if $\operatorname{rank} J(p) = n - \dim_pV$.
   - (iii) (One equation) Let $f \in k[X_1, \dots, X_n]$ with $\operatorname{Van}(V) = f\,k[X_1, \dots, X_n]$ and $f \ne 0$. Then $\dim_pV = n - 1$, and $p$ is a smooth point of $V$ if and only if $\partial_1f(p), \dots, \partial_nf(p)$ are not all $0$.
3. (Locality)
   - (i) If $U$ is an open subset of $X$ with $p \in U$, then $p$ is a smooth point of $X$ if and only if it is a smooth point of $U$. If $\varphi : X \to Y$ is an isomorphism, then $p$ is a smooth point of $X$ if and only if $\varphi(p)$ is a smooth point of $Y$, and $\dim_pX = \dim_{\varphi(p)}Y$.
   - (ii) If $N \ge 0$ and some open subset of $X$ containing $p$ is isomorphic to an open subset of $k^N$, then $p$ is a smooth point of $X$ and $\dim_pX = N$.
   - (iii) If $X$ is a union of open subsets each of which is isomorphic to an open subset of $k^N$ for some $N \ge 0$, then $X$ is smooth. In particular $k^N$ and $\mathbb{P}^N(k)$ are smooth.
4. (Products) If $p \in X$ and $q \in Y$, then $\dim_{(p,q)}(X \times Y) = \dim_pX + \dim_qY$. The point $(p, q)$ is a smooth point of $X \times Y$ if and only if $p$ is a smooth point of $X$ and $q$ is a smooth point of $Y$.
5. (An open condition) If $X$ is irreducible, then the set of all smooth points of $X$ is an open subset of $X$.
6. (Smooth points exist)
   - (i) If $n \ge 1$ and $f \in k[X_1, \dots, X_n]$ is irreducible, then the set of all smooth points of $\mathbf{Z}(f)$ is a nonempty open subset of $\mathbf{Z}(f)$. There is no condition on the characteristic of $k$.
   - (ii) If $\operatorname{char} k = 0$ and $X$ is irreducible, then the set of all smooth points of $X$ is a nonempty open subset of $X$ and is dense in $X$.
:::

## 직관

곡면 위의 평범한 점에서는 접평면이 있고, 접평면의 차원은 곡면의 차원과 같습니다. 원뿔의 꼭짓점은 다릅니다. 꼭짓점을 지나는 직선이 여러 방향으로 뻗어 있고, 그 방향들을 모두 담으려면 평면으로는 모자랍니다. 접공간이 도형보다 커지는 이런 점이 특이점입니다. (1)은 접공간이 도형보다 작아지는 일은 없다고 말합니다. 그래서 차원이 같다는 것은 접공간이 될 수 있는 만큼 작다는 뜻입니다.

(2)는 이것을 연립방정식의 말로 옮깁니다. $k^n$에서 차원이 $d$인 도형을 잘라 내려면 서로 다른 방향의 조건이 $n - d$개 필요합니다. $p$에서 방정식들의 일차 부분만 보아도 일차독립인 조건이 $n - d$개 나오면 $p$는 매끄럽습니다. 모자라면 방정식을 더 찾아보아야 합니다. 소멸 아이디얼의 생성원을 모두 넣고도 모자랄 때 비로소 특이점이라고 말할 수 있습니다.

접공간은 점의 아주 가까운 곳만으로 정해지므로 매끄러움도 그렇습니다. (3)의 (ii)는 그래서 가장 쓰기 쉬운 판정입니다. 어떤 도형을 $k^N$과 동형인 열린 조각들로 덮을 수 있으면, 방정식을 하나도 적지 않고 매끄럽다고 말할 수 있습니다. 다만 거꾸로는 아닙니다. 매끄러운 점이라고 해서 $k^N$의 열린집합과 동형인 열린 근방이 있는 것은 아닙니다. 해석학의 역함수 정리와 달리 자리스키 위상의 열린집합은 너무 크기 때문입니다.

(6)은 특이점이 드물다고 말합니다. 표수가 $0$이면 기약인 다양체의 거의 모든 점이 매끄럽습니다. 표수가 소수일 때 이 항목이 말하는 것은 기약인 다항식 하나로 정해지는 도형까지입니다.

## 증명

:::idea
(1)은 국소환에 관한 높이 정리의 결과이고, (2)는 (1)과 접공간의 계산을 합친 것이다. (5)는 행렬의 계수가 어떤 수 이상이라는 것이 소행렬식으로 적히는 열린 조건임을 쓴다. (6)에서는 모든 점이 특이점이면 $f$가 자기보다 차수가 낮은 편도함수를 나누게 된다.
:::

:::hint
(1)에서 $\dim_pX$를 국소환의 크룰 차원으로 바꾸고, 크룰 차원과 극대 아이디얼의 생성원의 개수를 견주어 보세요.
:::

:::hint
(6)의 (i)에서 모든 점이 특이점이라고 가정하면 $\partial_jf$는 $\mathbf{Z}(f)$에서 $0$입니다. $\operatorname{Van}(\mathbf{Z}(f))$는 무엇으로 생성되나요?
:::

:::hint
(6)의 (ii)는 기약인 다양체를 초곡면과 쌍유리 동치로 만든 뒤 열린집합을 옮겨 보세요.
:::

:::proof
아래에서 "접공간 항목"은 [[tangent-space-of-a-variety|다양체의 접공간]], "차원 항목"은 [[dimension-of-a-variety|다양체의 차원]]을 가리키고, $P = k[X_1, \dots, X_n]$이다.

**1의 증명.** $R = \mathcal{O}_{X,p}$는 극대 조건을 갖는 국소환이므로([[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]의 (7)) [[krull-height-theorem|크룰의 높이 정리]]의 (3)에 의해 $\operatorname{kdim} R$은 $\mathfrak{m}_{X,p}$를 생성하는 열의 가장 작은 길이 이하이다. 왼쪽은 $\dim_pX$이고(차원 항목의 (6)의 (ii)) 오른쪽은 $\dim_k T_pX$이다(접공간 항목의 (3)의 (i)).

**2의 증명.** (i) $E = \{v \in k^n : J(p)v = 0\}$이라 하면 $T_pV \subseteq E$이고 $\dim_k E = n - \operatorname{rank} J(p)$이므로(접공간 항목의 (1)의 (i)과 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)), (1)에 의해
$$
\begin{aligned}
\dim_pV &\le \dim_k T_pV \\
&\le n - \operatorname{rank} J(p)
\end{aligned}
$$
이다. 등식 $\operatorname{rank} J(p) = n - \dim_pV$가 성립하면 양 끝이 같으므로 가운데도 같다. 곧 $p$는 매끄러운 점이고, $\dim_k T_pV = \dim_k E$이므로 $T_pV = E$이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)).

(ii) 이때 $\dim_k T_pV = n - \operatorname{rank} J(p)$이므로(접공간 항목의 (1)의 (ii)) 매끄러운 점의 정의이다.

(iii) $f(p) = 0$이고 $f \ne 0$이므로 $f$는 상수가 아니고, $V = \mathbf{Z}(\operatorname{Van}(V)) = \mathbf{Z}(f)$이다(점집합의 소멸 아이디얼의 (3)). $V$의 모든 성분의 차원은 $n - 1$이므로([[hypersurface-sections|방정식의 개수와 차원]]의 (3)의 (i)) $\dim_pV = n - 1$이다. $1 \times n$ 행렬 $J(p)$의 계수는 성분이 모두 $0$이면 $0$이고 아니면 $1$이므로 (ii)에서 나온다.

**3의 증명.** (i) $\dim_k T_pX = \dim_k T_pU$이고(접공간 항목의 (3)의 (ii)) $\dim_pX = \dim_pU$이다(차원 항목의 (6)의 (ii)). $\varphi$가 동형사상이면 $d_p\varphi$는 동형사상이고(접공간 항목의 (4)의 (ii)), $\varphi$는 위상동형사상이므로 $X$의 기약 성분을 $Y$의 기약 성분으로, 그 성분과 동형인 것으로 옮긴다([[regular-map|정칙사상]]의 (1)의 (i), (ii)). 따라서 $\dim_pX = \dim_{\varphi(p)}Y$이다(차원 항목의 (1)).

(ii) $a \in k^N$이면 $T_a(k^N) = k^N$이고(접공간 항목의 (5)), $k^N$은 기약이며 $\dim k^N = N$이므로([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7), 차원 항목의 (1)) $a$는 $k^N$의 매끄러운 점이고 $\dim_a k^N = N$이다. (i)을 $p$를 품는 $X$의 열린집합, 동형사상, $k^N$의 열린집합에 차례로 쓴다. 여기서 차원은 차원 항목의 (6)의 (ii)에 의해 열린집합으로 바꾸어도 같다.

(iii) (ii)를 점마다 쓴다. $\mathbb{P}^N(k)$는 $k^N$과 동형인 열린집합 $U_1, \dots, U_{N+1}$의 합집합이다(정칙사상의 (4)의 (i)).

**4의 증명.** $X_1, \dots, X_r$과 $Y_1, \dots, Y_s$가 두 다양체의 기약 성분이면 $X \times Y$의 기약 성분은 $X_i \times Y_j$이고 그 차원은 $\dim X_i + \dim Y_j$이다([[dimension-of-products-and-finite-maps|유한 다항사상과 곱의 차원]]의 (4)). $(p, q) \in X_i \times Y_j$인 것은 $p \in X_i$이고 $q \in Y_j$인 것과 같으므로 첫 등식이 나온다. $\dim_k T_{(p,q)}(X \times Y) = \dim_k T_pX + \dim_k T_qY$이므로(접공간 항목의 (6))
$$
\begin{aligned}
&\dim_k T_{(p,q)}(X \times Y) \\
&\qquad - \dim_{(p,q)}(X \times Y) \\
&= (\dim_k T_pX - \dim_pX) \\
&\quad + (\dim_k T_qY - \dim_qY)
\end{aligned}
$$
이다. (1)에 의해 오른쪽의 두 항은 $0$ 이상이므로, 왼쪽이 $0$인 것은 정확히 두 항이 모두 $0$일 때이다.

**(가)** $A \in M_{s \times n}(k)$이고 $r \ge 1$이면, $\operatorname{rank} A \ge r$인 것은 정확히 $A$의 $r$차 [[minors-of-a-matrix|소행렬식]] 가운데 $0$이 아닌 것이 있을 때이다. $\operatorname{rank} A \ge r$이면 $A$의 행의 생성의 차원이 $r$ 이상이므로([[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (2)의 (i)) 일차독립인 $r$개의 행을 순서대로 고를 수 있다([[basis-over-a-field|체 위의 기저와 좌표]]의 (6)). 그 행들로 이루어진 $r \times n$ 행렬에 전치의 계수 항목의 (4)를 쓰면 가역인 $r$차 부분행렬이 있고, 그 행렬식은 $0$이 아니다([[determinant-over-a-field|체 위의 행렬식]]). 거꾸로 가역인 $r$차 부분행렬이 있으면 같은 (4)에 의해 그 $r$개의 행은 일차독립이고, 행의 생성의 차원은 $r$ 이상이다.

**5의 증명.** $d = \dim X$라 하고, $X$의 매끄러운 점 전체를 $X^{\mathrm{s}}$라 하자. 아핀인 열린집합들이 $X$를 덮으므로([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (2)의 (i)), 공집합이 아닌 아핀 열린집합 $U$마다 $X^{\mathrm{s}} \cap U$가 열려 있음을 보이면 된다. (3)의 (i)에 의해 $X^{\mathrm{s}} \cap U$는 $U$의 매끄러운 점 전체이고, $U$는 기약이며 $\dim U = d$이다(차원 항목의 (2)). 동형사상으로 옮겨 $U$가 기약인 대수적 집합 $V \subseteq k^n$이라 해도 된다. $n = d$이면 $n - \dim_pV = 0$이므로, $n \ge 1$일 때 (2)의 (i)을 $f_1 = 0$에 쓰면 모든 점이 매끄럽다. $n = 0$이면 $V = k^0$이고 (3)의 (iii)이다. $n > d$라 하고 $\operatorname{Van}(V)$를 생성하는 $f_1, \dots, f_s$를 잡자. $P$가 뇌터 환이므로 이런 유한 개의 다항식이 있다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)). (2)에 의해 $p \in V$가 매끄러운 점인 것은 정확히 $\operatorname{rank} J(p) \ge n - d$일 때이고, (가)에 의해 정확히 $J(p)$의 $n - d$차 소행렬식 가운데 $0$이 아닌 것이 있을 때이다. 소행렬식은 $p$에 관한 다항식이므로 이런 점 전체는 $V$의 열린집합이다.

**6의 증명.** (i) $V = \mathbf{Z}(f)$라 하자. $f$는 기약원이므로 상수가 아니고, $V$는 기약이며 $\operatorname{Van}(V) = fP$이다(기약인 대수적 집합과 소 아이디얼의 (6)의 (ii)). 기약인 공간은 공집합이 아니다. (5)에 의해 매끄러운 점이 하나 있음을 보이면 된다. 없다고 하자. (2)의 (iii)에 의해 모든 $j$와 $p \in V$에서 $\partial_jf(p) = 0$이므로 $\partial_jf \in fP$이다. $\partial_jf \ne 0$이면 $\operatorname{tdeg} \partial_jf < \operatorname{tdeg} f$인데, $0$이 아닌 $f$의 배수의 전체 차수는 $\operatorname{tdeg} f$ 이상이므로([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (3)의 (iii)) 모순이다. 따라서 모든 $j$에서 $\partial_jf = 0$이다.

$\operatorname{char} k = 0$이면 $f$는 상수이고(형식적 편도함수의 (6)의 (i)) 모순이다. 그렇지 않으면 $\operatorname{char} k$는 소수이고([[characteristic-of-a-ring|환의 표수]]의 (3)), 그것을 $\ell$이라 하자. 형식적 편도함수의 (6)의 (ii)에 의해 $f = \sum_{\alpha \in A} c_\alpha X^{\ell\alpha}$인 지수 벡터의 유한집합 $A$와 $c_\alpha \in k$가 있다. $k$는 대수적으로 닫혀 있으므로 $\alpha \in A$마다 $b_\alpha^\ell = c_\alpha$인 $b_\alpha \in k$가 있다. $P$의 표수도 $\ell$이므로 [[frobenius-map|프로베니우스 사상]]의 (1)에 의해
$$
f = \Bigl(\sum_{\alpha \in A} b_\alpha X^\alpha\Bigr)^{\ell}
$$
이다. 괄호 안의 다항식 $g$는 $f$가 $0$도 상수도 아니므로 $0$도 상수도 아니다. $f = g \cdot g^{\ell - 1}$이고 $\ell \ge 2$이므로 두 인수 모두 가역원이 아니다. 이것은 $f$가 기약원이라는 것에 어긋난다.

(ii) (5)와 (3)의 (i)에 의해, $X$를 공집합이 아닌 아핀 열린집합으로 바꾸어 $X$가 기약인 대수적 집합이라 해도 된다. 기약인 공간의 공집합이 아닌 열린집합은 조밀하므로([[irreducible-topological-space|기약인 위상공간]]의 (4)) 매끄러운 점이 하나 있음을 보이면 된다. [[birational-to-a-hypersurface|초곡면과의 쌍유리 동치]]의 (1), (3)에 의해 $m \ge 1$과 기약원 $h \in k[X_1, \dots, X_m]$이 있어 $X$와 $\mathbf{Z}(h)$는 쌍유리 동치이다. 따라서 $X$의 공집합이 아닌 열린집합 $U$와 $\mathbf{Z}(h)$의 공집합이 아닌 열린집합 $U'$이 있어 $U \cong U'$이다([[rational-maps-of-quasi-projective-varieties|준사영 다양체의 유리함수체와 유리사상]]의 (5)의 (c)). (i)에 의해 $\mathbf{Z}(h)$의 매끄러운 점 전체는 공집합이 아닌 열린집합이고 $\mathbf{Z}(h)$는 기약이므로 $U'$과 만난다. 그 점은 (3)의 (i)에 의해 $U'$의 매끄러운 점이고, 그것에 대응하는 $U$의 점은 $X$의 매끄러운 점이다.
:::

## 예시와 반례

:::example[포물선과 첨점이 있는 곡선]
$\mathbf{Z}(X_2 - X_1^2) \subseteq k^2$에서는 $\partial_2f = 1$이므로 (2)의 (iii)에 의해 모든 점이 매끄럽습니다. $f = X_2^2 - X_1^3$이면 $\partial_1f = -3X_1^2$, $\partial_2f = 2X_2$이므로 원점은 특이점입니다. 원점에서 접공간은 $k^2$ 전체이고 곡선의 차원은 $1$입니다. 두 다항식은 모두 기약원입니다.
:::

:::example[직선과 평면의 합집합]
$V = \mathbf{Z}(X_1X_2, X_1X_3) \subseteq k^3$은 평면 $x_1 = 0$과 직선 $x_2 = x_3 = 0$의 합집합입니다. $f_1 = X_1X_2$, $f_2 = X_1X_3$으로 적은 행렬은
$$
J(p) = \begin{pmatrix} p_2 & p_1 & 0 \\ p_3 & 0 & p_1 \end{pmatrix}
$$
입니다. $p = (1, 0, 0)$에서는 $\dim_pV = 1$이고 계수는 $2 = 3 - 1$입니다. $p = (0, 1, 0)$에서는 $\dim_pV = 2$이고 계수는 $1 = 3 - 2$입니다. (2)의 (i)에 의해 둘 다 매끄러운 점입니다. 필요한 계수가 점마다 다릅니다.
:::

:::counterexample[생성하지 않는 방정식으로 한 판정]
(2)의 (ii)에서 소멸 아이디얼을 생성한다는 조건은 뺄 수 없습니다. $k^2$의 직선 $V = \{x_2 = 0\}$은 $f_1 = X_2^2$의 영점이기도 합니다. $f_1$의 편도함수는 $V$의 모든 점에서 $0$이므로 계수는 $0$이고 $n - \dim_pV = 1$과 다릅니다. 그런데 $V \cong k^1$이므로 $V$의 모든 점은 매끄럽습니다.
:::

:::counterexample[매끄럽지만 아핀공간의 열린집합과 동형인 근방이 없는 곡선]
(3)의 (ii)의 역은 거짓입니다. $k$의 표수가 $2$가 아니고 $\lambda \ne 0, 1$이라 하고 $f = X_2^2 - X_1(X_1 - 1)(X_1 - \lambda)$라 합시다. $\partial_2f(p) = 0$이면 $p_2 = 0$이고 $p_1$은 $0$, $1$, $\lambda$ 가운데 하나인데, 서로 다른 세 근을 갖는 삼차식의 도함수는 근에서 $0$이 아니므로 $\partial_1f(p) \ne 0$입니다. 따라서 $E = \mathbf{Z}(f)$는 매끄럽습니다. $E$의 공집합이 아닌 열린집합이 $k^N$의 열린집합과 동형이면 $E$는 $k^N$과 쌍유리 동치가 되는데, [[nonrational-cubic-curve|유리곡선이 아닌 삼차곡선]]의 (5)에 의해 그럴 수 없습니다.
:::

## 확인 질문

:::check[기약인 대수적 집합 V 의 한 점 p 에서 접공간이 0 이면 V 는 무엇인가?]
$\{p\}$입니다. (1)에 의해 $\dim V = \dim_pV \le 0$이므로 $V$는 $0$차원이고 유한집합입니다. 기약인 유한집합은 한 점입니다. 한 점은 (3)의 (iii)에서 $N = 0$인 경우이므로 매끄럽습니다.
:::

:::check[매끄러운 다양체의 닫힌집합은 매끄러운가?]
아닙니다. $k^2$은 매끄럽지만 그 안의 $\mathbf{Z}(X_1X_2)$는 원점이 특이점입니다. 원점에서 접공간은 $2$차원이고 두 성분의 차원은 모두 $1$입니다.
:::
