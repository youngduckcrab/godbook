---
title: 알렉산드로프–제이만 정리
title_en: Alexandrov–Zeeman Theorem
aliases: [알렉산드로프 정리, 제이만 정리, 인과 동형, 인과 구조와 로런츠 변환, Alexandrov theorem, Zeeman theorem, causality implies the Lorentz group, causal automorphism]
kind: theorem
field: relativity
msc: ["83A05", "51B20"]
level: undergrad
summary: 공간의 차원이 2 이상일 때, 두 점이 빛으로 이어지는지를 두 방향으로 지키는 전단사는 로런츠 변환과 양수배와 평행이동을 합성한 것뿐이다. 인과 순서나 시간 순서를 두 방향으로 지키는 전단사는 그 가운데 로런츠 변환이 시간 방향을 지키는 것과 같다.
requires: [minkowski-form, causal-vectors, lorentz-group, orthochronous-lorentz-group, lorentz-boost, causal-order, order-intervals-in-minkowski-space, light-cone-preserving-bijections-are-affine, proportional-quadratic-forms, injective-surjective-bijective, square-root-exists]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.4절, Theorem 3, p.10 과 그 증명 자리의 설명, p.11; Theorem 4 와 그 뒤의 설명, p.11–12; 2.5절, Lemma 8 의 적용, p.15"
    checked: original
    note: "(2)는 Theorem 3 에서 관계가 ≥ 이거나 > 인 경우이고, (1)은 Theorem 4 에서 관계가 (p−q)²=0 인 경우이다. 출처의 n 은 시간까지 센 차원이므로 출처의 n≥3 이 이 항목의 n≥2 이다. 출처는 두 정리를 증명하지 않고 문헌을 가리킨다. 이 항목의 증명은 이 사이트가 쓴 것이고, 마지막 단계인 비례 상수와 제곱근은 p.15 의 적용과 같다. Theorem 3 은 미래 빛꼴의 관계 하나를, Theorem 4 는 시간의 방향을 보지 않는 관계 둘((p−q)²≥0 과 (p−q)²>0)을 더 다루며 이 항목은 이것들을 싣지 않는다. '역사와 맥락'에 적은 물음은 출처가 Theorem 4 뒤에(p.12) 적은 것이다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "5.2절 Causality relations and the Lorentz group, Theorem 4, p.30; Theorem 5, p.31"
    checked: original
    note: "같은 저자의 다른 글에 실린 같은 두 정리이다. 번호가 다르다. 여기에도 증명은 없다. Theorem 4 는 Alexandrov 와 Zeeman 이 서로 독립으로, Theorem 5 는 Alexandrov 와 뒤에 다른 방법으로 Borchers, Hegerfeld 가 보였다고 적는다. 반례 '공간이 1차원이면 거짓이다'는 p.30 에서 시공간의 차원이 2 일 때 드는 사상과 같은 발상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n \ge 2$가 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식에서 정한 $q$와 표준기저의 $e_0$은 [[minkowski-form|민코프스키 공간]]의 것이다. $\operatorname{O}(1, n)$은 [[lorentz-group|로런츠 군]], $\operatorname{O}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다. 인과 순서 $\preceq$, 시간 순서 $\ll$, 관계 $\sim_0$과 "두 방향으로 지킨다"는 [[causal-order|인과 순서와 시간 순서]]의 것이다.

$f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$이 [[injective-surjective-bijective|전단사]]라 하자. 연속이라고는 가정하지 않는다.

1. (빛으로 이어짐) 다음 둘은 서로 같은 말이다.
   - (가) $f$는 $\sim_0$을 두 방향으로 지킨다.
   - (나) 모든 $x$에서 $f(x) = \lambda\Lambda x + a$인 실수 $\lambda > 0$, $\Lambda \in \operatorname{O}(1, n)$, $a \in \mathbb{R}^{1+n}$이 있다.
2. (순서) 다음 셋은 서로 같은 말이다.
   - (가) $f$는 $\preceq$를 두 방향으로 지킨다.
   - (나) $f$는 $\ll$을 두 방향으로 지킨다.
   - (다) 모든 $x$에서 $f(x) = \lambda\Lambda x + a$인 실수 $\lambda > 0$, $\Lambda \in \operatorname{O}^{+}(1, n)$, $a \in \mathbb{R}^{1+n}$이 있다.
3. (하나뿐이다) (1)의 (나)의 $\lambda$, $\Lambda$, $a$는 $f$마다 하나뿐이다. $a = f(0)$이고 $\lambda = \sqrt{-q(f(e_0) - f(0))}$이다.
4. (간격을 한 번만 재면) $f$가 (1)의 (가)를 만족하고, $q(y - x) \ne 0$이면서 $q(f(y) - f(x)) = q(y - x)$인 두 점 $x$, $y$가 하나라도 있으면 $\lambda = 1$이고, 모든 $x$, $y$에서 $q(f(y) - f(x)) = q(y - x)$이다.
:::

:::english
Let $n \ge 2$ be a natural number. The function $q$ defined by the Minkowski form on $\mathbb{R}^{1+n}$ and the vector $e_0$ of the standard basis are those of Minkowski space. $\operatorname{O}(1, n)$ is the Lorentz group and $\operatorname{O}^{+}(1, n)$ the group of orthochronous Lorentz transformations. The causal order $\preceq$, the chronological order $\ll$, the relation $\sim_0$ and "preserves in both directions" are those of the entry on causal and chronological order.

Let $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$ be a bijection. We do not assume that it is continuous.

1. (Lightlike relation) The following two are equivalent.
   - (a) $f$ preserves $\sim_0$ in both directions.
   - (b) There are a real number $\lambda > 0$, $\Lambda \in \operatorname{O}(1, n)$ and $a \in \mathbb{R}^{1+n}$ with $f(x) = \lambda\Lambda x + a$ for all $x$.
2. (Orders) The following three are equivalent.
   - (a) $f$ preserves $\preceq$ in both directions.
   - (b) $f$ preserves $\ll$ in both directions.
   - (c) There are a real number $\lambda > 0$, $\Lambda \in \operatorname{O}^{+}(1, n)$ and $a \in \mathbb{R}^{1+n}$ with $f(x) = \lambda\Lambda x + a$ for all $x$.
3. (Uniqueness) For each $f$, the $\lambda$, $\Lambda$ and $a$ in (1)(b) are unique. We have $a = f(0)$ and $\lambda = \sqrt{-q(f(e_0) - f(0))}$.
4. (Measuring one interval) If $f$ satisfies (1)(a) and there is at least one pair of points $x$, $y$ with $q(y - x) \ne 0$ and $q(f(y) - f(x)) = q(y - x)$, then $\lambda = 1$, and $q(f(y) - f(x)) = q(y - x)$ for all $x$ and $y$.
:::

## 직관

로런츠 변환은 보통 "간격 $q$를 보존하는 선형사상"으로 소개합니다. 이 정리는 훨씬 적게 물어도 거의 같은 답을 얻는다고 말합니다. 시공간의 점에 이름을 새로 붙이는데, 어느 두 점이 빛으로 이어지는지만 그대로 두기로 합시다. 간격의 값도, 직선도, 연속도 묻지 않습니다. 그래도 허락되는 이름 붙이기는 로런츠 변환, 원점 옮기기, 그리고 단위를 한꺼번에 바꾸는 것뿐입니다.

단위가 남는 것은 당연합니다. 모든 시간과 거리를 두 배로 늘려도 빛은 여전히 빠르기가 $1$이고, 누가 누구에게 영향을 줄 수 있는지도 그대로입니다. 그래서 인과 관계만으로는 시계의 눈금을 정할 수 없습니다. (4)는 눈금을 한 군데에서만 맞추면 모든 곳에서 맞는다는 말입니다.

빛으로 이어지는지만 보면 과거와 미래를 뒤집은 것을 알아챌 수 없습니다. 순서까지 지키라고 하면 그 가능성이 빠지고, 시간 방향을 지키는 로런츠 변환만 남습니다.

공간이 1차원이면 이 정리는 거짓입니다. 빛이 갈 수 있는 방향이 둘뿐이어서 서로 다른 방향의 눈금을 맞추어 줄 것이 없기 때문입니다.

## 증명

:::idea
필요한 일은 앞의 두 항목이 했다. [[light-cone-preserving-bijections-are-affine|빛원뿔을 지키는 전단사는 아핀]]이므로 $f(x) = Ax + a$이고 $A$는 빛꼴 벡터를 빛꼴 벡터로 보낸다. 그러면 [[proportional-quadratic-forms|같은 빛원뿔을 갖는 형식은 비례]]하므로 $A$는 로런츠 변환의 양수배이다. 순서를 지키는 전단사는 겹원뿔의 정리에 의해 빛으로 이어짐도 지키므로 같은 꼴이고, 시간 방향만 확인하면 된다.
:::

:::hint
$\preceq$를 지키는 $f$가 $\sim_0$도 지킨다는 것을 어느 항목이 보여 주었나요? 그 다음에는 $0 \ll e_0$의 상을 보세요.
:::

:::proof
**(1)의 증명.** (나)이면 [[causal-order|인과 순서와 시간 순서]]의 (4)에 의해 (가)이다. (가)라 하자. $n \ge 2$이므로 [[light-cone-preserving-bijections-are-affine|빛원뿔을 지키는 전단사는 아핀이다]]의 (1), (2)에 의해 가역행렬 $A$가 있어 모든 $x$에서 $f(x) = Ax + f(0)$이고, $k$가 [[causal-vectors|빛꼴]]이면 $Ak$도 빛꼴이어서 $q(Ak) = 0$이다. [[proportional-quadratic-forms|같은 빛원뿔을 갖는 형식은 비례한다]]의 (3)에 의해 $\alpha > 0$이고 $\alpha^{-1/2}A \in \operatorname{O}(1, n)$인 실수 $\alpha$가 있다. $\lambda = \sqrt{\alpha}$, $\Lambda = \lambda^{-1}A$, $a = f(0)$으로 두면 (나)를 얻는다.

**(2)의 증명.** (가)와 (나)가 같은 말이라는 것은 [[order-intervals-in-minkowski-space|겹원뿔과 보통 위상]]의 (6)이다. (다)이면 인과 순서와 시간 순서의 (4)에 의해 (가)이고 (나)이다. (가)와 (나)가 성립한다고 하자. 겹원뿔과 보통 위상의 (6)에 의해 $f$는 $\sim_0$도 두 방향으로 지키므로, (1)에 의해 $f(x) = \lambda\Lambda x + a$인 $\lambda > 0$, $\Lambda \in \operatorname{O}(1, n)$, $a$가 있다. $0 \ll e_0$이므로 $f(0) \ll f(e_0)$이고 $f(e_0) - f(0) = \lambda\Lambda e_0$은 미래 시간꼴이다. $\lambda > 0$이므로 $\Lambda e_0$도 미래 벡터이다. $e_0$은 미래 시간꼴이므로 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (2)에 의해 $\Lambda \in \operatorname{O}^{+}(1, n)$이다.

**(3)의 증명.** $f(x) = \lambda\Lambda x + a$이면 $f(0) = a$이다. 로런츠 군의 (1)에 의해 $q(f(e_0) - f(0)) = \lambda^2 q(\Lambda e_0) = \lambda^2 q(e_0) = -\lambda^2$이고 $\lambda > 0$이므로 $\lambda$는 식에 적은 [[square-root-exists|제곱근]]이다. 그러면 모든 $x$에서 $\Lambda x = \lambda^{-1}(f(x) - a)$이므로 $\Lambda$도 $f$로 정해진다.

**(4)의 증명.** 모든 $x$, $y$에서 $q(f(y) - f(x)) = \lambda^2 q(\Lambda(y - x)) = \lambda^2 q(y - x)$이다. 가정의 두 점에서 $\lambda^2 q(y - x) = q(y - x) \ne 0$이므로 $\lambda^2 = 1$이고 $\lambda = 1$이다.
:::

## 예시와 반례

:::example[f 의 값에서 눈금과 로런츠 변환 읽기]
$n = 2$이고 $f(x) = \bigl(\frac{5}{2}x_0 + \frac{3}{2}x_1 + 1,\ \frac{3}{2}x_0 + \frac{5}{2}x_1,\ 2x_2\bigr)$라 합시다. $f(0) = (1, 0, 0)$이고 $f(e_0) - f(0) = \left(\frac{5}{2}, \frac{3}{2}, 0\right)$이므로 $-q = \frac{25}{4} - \frac{9}{4} = 4$이고 $\lambda = 2$입니다. 따라서
$$
\Lambda = \begin{pmatrix} \frac{5}{4} & \frac{3}{4} & 0 \\ \frac{3}{4} & \frac{5}{4} & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
이고, 이것은 신속도가 $\ln 2$인 [[lorentz-boost|부스트]]입니다. $\Lambda_{0,0} = \frac{5}{4} > 0$이므로 $f$는 세 관계를 모두 두 방향으로 지킵니다.
:::

:::example[과거와 미래를 뒤집는 사상]
$f(x) = (-x_0, \mathbf{x})$는 $\lambda = 1$, $\Lambda = J$인 경우입니다. $\sim_0$은 지키지만 $0 \ll e_0$인데 $f(e_0) = -e_0 \ll 0$이므로 순서는 지키지 않습니다. (1)과 (2)가 다른 것은 이 사상 때문이고, 그뿐입니다. $\operatorname{O}(1, n)$의 원소는 $\operatorname{O}^{+}(1, n)$의 원소이거나 그것에 $J$를 곱한 것입니다.
:::

:::counterexample[공간이 1차원이면 거짓이다]
$n = 1$에서 $s = x_0 + x_1$, $t = x_0 - x_1$로 쓰면 $x \preceq y$는 $s$와 $t$가 둘 다 줄지 않는다는 뜻입니다. 그래서 $s$를 $s^3$으로 바꾸는 사상은 순서를 두 방향으로 지키는 전단사이지만 아핀이 아닙니다. $n \ge 2$는 (1)과 (2)에 모두 필요합니다.
:::

:::counterexample[순서를 한 방향으로만 지키는 전단사]
$f(x) = (2x_0, \mathbf{x})$는 $x \preceq y$이면 $f(x) \preceq f(y)$이고 전단사이지만, $q(f(e_0 + e_1)) = -4 + 1 = -3$이므로 빛꼴 벡터를 시간꼴 벡터로 보냅니다. 따라서 (2)의 (다)의 꼴이 아닙니다. 두 방향이라는 가정을 한 방향으로 줄이면 (2)는 거짓입니다.
:::

## 역사와 맥락

Giulini 의 글(2.4절)은 이 정리를 A. D. Alexandrov 와 E. C. Zeeman 이 서로 독립으로 증명했다고 적습니다. 빛으로 이어짐만 지킨다고 가정한 (1)은 알렉산드로프의 정리라고 불리기도 합니다. 같은 글은 이것을 "빛의 빠르기가 일정하다는 것만으로 좌표 바꿈의 군이 얼마나 정해지는가"라는 물음에 대한 답으로 소개합니다. 답은 평행이동과 로런츠 변환에 일정한 배율을 더한 것입니다. 이 읽기에는 좌표 바꿈이 시공간 전체의 전단사이고, 빛으로 이어진 두 점이 두 방향으로 그대로 이어진다는 가정이 들어 있습니다.

## 확인 질문

:::check[증명의 어느 단계가 $n = 1$에서 무너질까?]
아핀이라는 단계입니다. 아핀이라고 가정해도 (1)은 그대로 성립하지 않습니다. 같은 빛원뿔을 갖는 형식의 항목의 (4)처럼 $x_0$과 $x_1$을 맞바꾸는 행렬은 $\sim_0$을 지키지만 $q$의 부호를 바꾸어 로런츠 변환의 양수배가 아니기 때문입니다.
:::

:::check[$\ll$을 두 방향으로 지키고 $f(0) = 0$, $f(e_0) = e_0$인 전단사는 어떤 것일까?]
(3)에 의해 $a = 0$이고 $\lambda = \sqrt{-q(e_0)} = 1$이므로 $f(x) = \Lambda x$이고 $\Lambda e_0 = e_0$입니다. [[lorentz-group|로런츠 군]]의 (6)에 의해 $\Lambda = \operatorname{diag}(1, Q)$인 직교행렬 $Q \in \operatorname{O}(n)$이 있습니다. 곧 시간은 그대로 두고 공간만 돌리거나 뒤집는 것입니다.
:::
