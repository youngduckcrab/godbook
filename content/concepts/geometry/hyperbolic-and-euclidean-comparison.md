---
title: 유클리드 평면과 다른 점
title_en: How the Hyperbolic Half-Plane Differs from the Euclidean Plane
aliases: [쌍곡기하와 유클리드기하의 비교, 닮음이 없다, hyperbolic versus Euclidean geometry, no similarities]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "유클리드 평면에서 성립하는 여러 사실이 쌍곡 거리를 준 상반평면에서는 성립하지 않는다는 것을 한자리에 모은다. 직선 밖의 점을 지나 만나지 않는 직선이 무한히 많고, 네 각이 모두 직각인 사각형이 없으며, 모든 거리를 1 이 아닌 일정한 배로 바꾸는 사상이 없다는 것 등을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, geometric-sequence-limit, exponential-function, natural-logarithm, definition-of-pi, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, distance-to-a-set, hyperbolic-distance, hyperbolic-line, hyperbolic-segments-and-rays, hyperbolic-angle, hyperbolic-law-of-cosines, angle-sum-of-a-hyperbolic-triangle, hyperbolic-triangle-from-sides-or-angles, hyperbolic-right-triangle, hyperbolic-triangle-examples, relative-position-of-hyperbolic-lines, angle-of-parallelism, hyperbolic-cycles, circumscribed-circle-of-a-hyperbolic-triangle, inscribed-circle-of-a-hyperbolic-triangle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "11 Neutral plane, D Proving that something cannot be proved, 11.16 Theorem, 11.17 Theorem, p.88–89"
    checked: original
    note: "출처는 평행선 공리를 뺀 공리들이 성립하는 평면이 유클리드 평면인 것과 같은 말 여섯을 (a)부터 (f)까지 적고, 그 책에서는 증명하지 않는다고 밝힌다. (1), (2), (4), (5), (6), (7)은 상반평면에서 그 여섯이 모두 성립하지 않는다는 말이고, 앞 항목들의 정리에서 나온다. 여섯이 서로 같은 말이라는 것은 이 항목이 다루지 않는다."
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, C Circles, 12.11 Exercise, p.97; D Axioms, 12.20 Claim, p.101; 13 Geometry of the h-plane, A The angle of parallelism, 13.5 Exercise, p.105; B Inradius of h-triangle, 13.6 Theorem, p.105; C Circles, horocycles, and equidistants, p.106–107; D Hyperbolic triangles, 13.10 Theorem, p.107–108, 13.11 AAA congruence condition, p.108; 11 Neutral plane, E Curvature, p.90"
    checked: original
    note: "직선 밖의 점을 지나 만나지 않는 쌍곡 직선이 둘 이상이라는 것과, 세 각이 같으면 합동이라는 것이다. (1)과 (3)의 내용이다. 12.11 은 (5), 13.6 은 (7), 13.10 은 (2)이고, p.107 은 직선의 등거리곡선이 유클리드 평면에서는 직선이지만 쌍곡평면에서는 다르다고 적어 (6)의 첫 문장과 닿는다. 13.5 는 변의 길이가 100 인 정삼각형의 각이 아주 작다는 문제이다. 11장 p.90 은 거리를 확대하면 곡률이 다른 평면이 된다고 적으며, (8)은 이 평면에서 자신으로 가는 그런 사상이 k = 1 일 때뿐이라는 말이다."
  - ref: papadopoulos-lobachevsky-trigonometry
    loc: "1 Introduction, p.2; 3 The horosphere as a model of Euclidean space, p.9"
    checked: original
    note: "출처는 로바쳅스키의 기하를 유클리드의 공리 가운데 평행선 공리만 부정으로 바꾼 것으로 설명하고, p.9 에서 닮았지만 합동이 아닌 두 삼각형이 있다고 가정하는 것이 평행선 공리를 더하는 것과 같은 말이라고 적는다. (3)이 뒤의 말과 닿아 있다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.95; Exercises 3.2, 3, p.97"
    checked: original
    note: "직선 밖의 점을 지나 만나지 않는 직선이 무한히 많다는 것과, 세 각이 같은 두 삼각형이 합동임을 보이라는 연습이다. (1)과 (3)이다."
  - ref: martelli-geometric-topology
    loc: "2.1.5 Lines, Remark 2.1.14, p.49"
    checked: original
    note: "출처는 직선 밖의 한 점을 지나고 그 직선과 만나지 않는 직선이 유클리드 평면에서는 하나, 구면에서는 0개, 쌍곡평면에서는 무한히 많다고 적는다. (1)이 마지막 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 각은 [[hyperbolic-angle|쌍곡 각]], 쌍곡 삼각형은 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 합동은 [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]], 외접원은 [[circumscribed-circle-of-a-hyperbolic-triangle|쌍곡 삼각형의 외접원]], 내접원은 [[inscribed-circle-of-a-hyperbolic-triangle|쌍곡 삼각형의 내접원]], 등거리곡선은 [[hyperbolic-cycles|원과 호로사이클과 등거리곡선]]의 것이다. $\operatorname{dist}(z, L)$은 쌍곡 거리를 준 $\mathfrak{H}$에서의 [[distance-to-a-set|점과 집합 사이의 거리]]이다.

다음이 성립한다.

1. (**만나지 않는 직선**) 쌍곡 직선 $L$과 $L$에 들지 않는 $p \in \mathfrak{H}$마다, $p$를 지나고 $L$과 만나지 않는 쌍곡 직선이 무한히 많다.
2. (**각의 합**) 세 각의 합이 $\pi$인 쌍곡 삼각형은 없다. 합은 언제나 $\pi$보다 작다.
3. (**같은 세 각**) 차례로 세 각이 같은 두 쌍곡 삼각형은 합동이고, 따라서 변의 길이도 같다.
4. (**네 직각**) $\mathfrak{H}$의 네 점 $P_1$, $P_2$, $P_3$, $P_4$ 가운데 어느 셋도 한 쌍곡 직선에 들지 않고 $[P_1, P_3]_{\mathfrak{H}}$와 $[P_2, P_4]_{\mathfrak{H}}$가 만난다고 하자. 그러면 $\angle_{P_1}(P_4, P_2)$, $\angle_{P_2}(P_1, P_3)$, $\angle_{P_3}(P_2, P_4)$, $\angle_{P_4}(P_3, P_1)$가 모두 $\pi/2$일 수는 없다.
5. (**외접원**) 외접원이 없는 쌍곡 삼각형이 있다.
6. (**일정한 거리**) 쌍곡 직선에서 같은 쪽으로 같은 거리 $\rho > 0$에 있는 점 전체의 집합은 쌍곡 직선이 아니다. 또 $L$과 $L'$이 서로 다른 쌍곡 직선이면 집합 $\{\operatorname{dist}(u, L') : u \in L\}$은 위로 유계가 아니다.
7. (**내접원**) 모든 쌍곡 삼각형의 내접원의 반지름은 $\tfrac{1}{2}\ln 3$보다 작다.
8. (**크기만 바꾸는 사상**) $k$가 양의 실수이고, 함수 $f : \mathfrak{H} \to \mathfrak{H}$가 모든 $z$, $w \in \mathfrak{H}$에서
   $$
   d_{\mathfrak{H}}(f(z), f(w)) = k\,d_{\mathfrak{H}}(z, w)
   $$
   를 만족하면 $k = 1$이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines, angles and triangles, congruence, circumscribed and inscribed circles and equidistant curves are those of their entries. $\operatorname{dist}(z, L)$ is the distance from a point to a set in $\mathfrak{H}$ with the hyperbolic distance.

The following hold.

1. (**Lines that do not meet**) For every hyperbolic line $L$ and every $p \in \mathfrak{H}$ not in $L$ there are infinitely many hyperbolic lines through $p$ that do not meet $L$.
2. (**Angle sum**) No hyperbolic triangle has angle sum $\pi$. The sum is always less than $\pi$.
3. (**Equal angles**) Two hyperbolic triangles whose three angles are equal in order are congruent, and hence have equal side lengths.
4. (**Four right angles**) Let $P_1$, $P_2$, $P_3$, $P_4$ be four points of $\mathfrak{H}$, no three on a hyperbolic line, such that $[P_1, P_3]_{\mathfrak{H}}$ and $[P_2, P_4]_{\mathfrak{H}}$ meet. Then $\angle_{P_1}(P_4, P_2)$, $\angle_{P_2}(P_1, P_3)$, $\angle_{P_3}(P_2, P_4)$, $\angle_{P_4}(P_3, P_1)$ cannot all be $\pi/2$.
5. (**Circumscribed circles**) There is a hyperbolic triangle without a circumscribed circle.
6. (**Constant distance**) The set of all points on one side of a hyperbolic line at a given distance $\rho > 0$ from it is not a hyperbolic line. Moreover, if $L$ and $L'$ are distinct hyperbolic lines, the set $\{\operatorname{dist}(u, L') : u \in L\}$ is not bounded above.
7. (**Inscribed circles**) The radius of the inscribed circle of every hyperbolic triangle is less than $\tfrac{1}{2}\ln 3$.
8. (**Maps that only change size**) If $k$ is a positive real number and a function $f : \mathfrak{H} \to \mathfrak{H}$ satisfies
   $$
   d_{\mathfrak{H}}(f(z), f(w)) = k\,d_{\mathfrak{H}}(z, w)
   $$
   for all $z$, $w \in \mathfrak{H}$, then $k = 1$.
:::

## 직관

앞의 일곱은 따로 떨어진 사실처럼 보이지만 서로 닿아 있습니다. 만나지 않는 직선이 많으니 두 수직이등분선이 만나지 않을 수 있고, 그래서 외접원이 없는 삼각형이 생깁니다. 각의 합이 모자라니 네 각이 모두 직각일 수 없습니다.

(8)은 이 평면에 정해진 크기가 있다는 말입니다. 유클리드 평면의 그림은 두 배로 확대해도 모든 거리가 두 배가 될 뿐 모양이 같습니다. 여기서는 변의 길이가 두 배인 정삼각형을 만들면 각이 작아지고, 중점까지의 거리는 두 배가 되지 않습니다. 그래서 큰 그림과 작은 그림을 구별할 수 있습니다.

상반평면을 가까이에서 보면 유클리드 평면과 닮아 보입니다. 작은 삼각형의 각의 합은 $\pi$에 가깝고, 짧은 거리에서는 피타고라스 정리도 거의 맞습니다. 차이는 거리가 커질수록 드러납니다.

## 증명

:::idea
(1)부터 (7)까지는 앞 항목의 정리를 옮겨 적은 것이다. (8)에서는 세 변의 길이가 $t$인 삼각형의 꼭짓점에서 맞은편 변의 중점까지의 거리 $m(t)$를 본다. $f$는 중점을 중점으로 보내므로 $m(kt) = k\,m(t)$이어야 하는데, $m(t) - t/2$는 $0$보다 크고 유계이다.
:::

:::hint
$m(t)$는 $\cosh t = \cosh\tfrac{t}{2}\cosh m(t)$를 만족한다. $\cosh t \le \exp(t)$와 $\cosh\tfrac{t}{2} \ge \tfrac{1}{2}\exp(\tfrac{t}{2})$로 $m(t)$를 위에서 눌러 보라.
:::

:::proof
**1–7의 증명.** (1)은 [[angle-of-parallelism|평행각]]의 (4)이다. (2)와 (4)는 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]의 (1)과 (4)이다. (3)은 [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 (1)의 (라), (가), (다)이다. (5)는 [[circumscribed-circle-of-a-hyperbolic-triangle|쌍곡 삼각형의 외접원]]의 (4)에서 $-1 + i$, $i$, $1 + i$를 잡으면 나온다. (6)의 첫 문장은 [[hyperbolic-cycles|원과 호로사이클과 등거리곡선]]의 (3), 둘째 문장은 [[relative-position-of-hyperbolic-lines|두 쌍곡 직선의 위치와 공통수선]]의 (6)이다. (7)은 [[inscribed-circle-of-a-hyperbolic-triangle|쌍곡 삼각형의 내접원]]의 (3)이다.

**8의 증명.** *중점까지의 거리.* $t$가 양의 실수일 때, 세 변의 길이가 모두 $t$인 쌍곡 삼각형 $PQR$를 잡고([[hyperbolic-triangle-examples|쌍곡 삼각형의 예]]의 (1)) $M$을 $Q$와 $R$의 쌍곡 중점이라 하자. [[hyperbolic-right-triangle|쌍곡 직각삼각형]]의 (6)에 의해 $PQM$은 $M$에서 직각이고 $P$, $Q$ 사이의 거리는 $t$, $Q$, $M$ 사이의 거리는 $t/2$이다. 같은 항목의 (1)에 의해
$$
\cosh t = \cosh\frac{t}{2}\cosh d_{\mathfrak{H}}(P, M)
$$
이다. 따라서 $d_{\mathfrak{H}}(P, M)$은 $t$만으로 정해진다. 이것을 $m(t)$로 쓴다.

*$m(kt) = k\,m(t)$이다.* $f(P)$, $f(Q)$, $f(R)$ 사이의 거리는 모두 $kt > 0$이다. $kt < kt + kt$이므로 이 세 점을 모두 지나는 쌍곡 직선은 없고([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (2)의 (iv)), $f(P)$, $f(Q)$, $f(R)$는 세 변의 길이가 모두 $kt$인 쌍곡 삼각형을 이룬다. $f(M)$에서 $f(Q)$와 $f(R)$까지의 거리는 둘 다 $kt/2$이므로, 같은 항목의 (3)에 의해 $f(M)$은 $f(Q)$와 $f(R)$의 쌍곡 중점이다. 그러므로
$$
\begin{aligned}
m(kt) &= d_{\mathfrak{H}}(f(P), f(M)) \\
&= k\,m(t)
\end{aligned}
$$
이다.

*$m(t) - t/2$의 크기.* $e(t) = m(t) - \dfrac{t}{2}$로 두자. $\cosh t = 2\bigl(\cosh\tfrac{t}{2}\bigr)^2 - 1$이고 $\cosh\tfrac{t}{2} > 1$이므로 $\cosh t > \bigl(\cosh\tfrac{t}{2}\bigr)^2$이고, 따라서 $\cosh m(t) > \cosh\tfrac{t}{2}$, 곧 $e(t) > 0$이다. 또 $\cosh t \le \exp(t)$이고 $\cosh\tfrac{t}{2} \ge \tfrac{1}{2}\exp(\tfrac{t}{2})$이므로
$$
\begin{aligned}
\frac{1}{2}\exp(m(t)) &\le \cosh m(t) \\
&\le 2\exp\Bigl(\frac{t}{2}\Bigr)
\end{aligned}
$$
이고, $m(t) \le \tfrac{t}{2} + \ln 4$이다. 모든 양의 실수 $t$에서 $0 < e(t) \le \ln 4$이다.

*마무리.* 모든 $t > 0$에서 $e(kt) = k\,m(t) - k\tfrac{t}{2} = k\,e(t)$이다. $e_1 = e(1) > 0$이라 하자. $k > 1$이면 귀납으로 모든 자연수 $j$에서 $e(k^j) = k^je_1$이고, 이것은 $\ln 4$ 이하이다. 그러나 $(k^j)$는 유계가 아니므로([[geometric-sequence-limit|등비수열의 극한]]의 (3)) 어긋난다. $k < 1$이면 $t = s/k$를 넣어 모든 $s > 0$에서 $e(s/k) = \tfrac{1}{k}e(s)$를 얻고, $1/k > 1$로 같은 논법을 쓰면 어긋난다. 따라서 $k = 1$이다.
:::

## 예시와 반례

:::example[변을 두 배로 늘인 정삼각형]
변의 길이가 $1$이면 $\cosh m(1) = \cosh 1/\cosh\tfrac{1}{2}$에서 $m(1)$은 약 $0.8340$이고, 변의 길이가 $2$이면 $m(2)$는 약 $1.5394$입니다. $m(2)$는 $2m(1)$, 약 $1.6681$보다 작습니다. 유클리드 평면에서는 이 거리가 변의 길이의 $\tfrac{\sqrt{3}}{2}$배이므로 정확히 두 배가 됩니다.
:::

:::counterexample[유클리드 평면의 확대]
$\mathbb{C}$에서 $z$를 $2z$로 보내는 함수는 모든 유클리드 거리를 두 배로 만듭니다. 같은 식을 $\mathfrak{H}$에서 쓰면 쌍곡 거리는 하나도 바뀌지 않습니다. 이 함수는 $h_A$ 꼴의 등거리사상이기 때문입니다.
:::

:::counterexample[한 직선 위에서만 거리를 두 배로 하는 함수]
$\mathfrak{H}$ 전체가 아니라 쌍곡 직선 하나 위에서만 보면 거리를 두 배로 하는 함수가 있습니다. 허수축에서 $it$를 $it^2$으로 보내면 $|\ln(t'^2/t^2)| = 2|\ln(t'/t)|$입니다. (8)은 삼각형을 품는 $\mathfrak{H}$ 전체에서 정의된 함수에 대한 말입니다.
:::

## 역사와 맥락

직선 밖의 점을 지나 그 직선과 만나지 않는 직선이 하나뿐이라는 것은 유클리드 기하의 공리 하나와 닿아 있습니다. Petrunin 의 책은 이 공리를 다른 공리에서 끌어내려는 시도가 오래 이어졌고, 틀린 증명들은 이 공리와 같은 힘을 갖는 다른 사실을 저도 모르게 썼다고 적습니다. 같은 책은 쌍곡기하에 모순이 없는 것과 유클리드 기하에 모순이 없는 것이 같은 말이라는 정리를 소개하고, 그 증명을 처음 가진 사람이 로바쳅스키인 듯하며 뒤에 벨트라미가 한 방향을 더 간결하게 증명했다고 말합니다.

이 사이트는 유클리드 기하의 공리계를 다루지 않으므로, 공리들 사이의 관계는 여기서 정리로 적지 않습니다.

## 확인 질문

:::check[(1)에서 $L$과 만나지 않는 직선이 하나뿐인 점 $p$를 잘 고를 수는 없는가?]
없습니다. (1)은 $L$에 들지 않는 모든 $p$에 대한 말입니다. $p$가 $L$에 아주 가까우면 평행각이 $\pi/2$에 가까워서, 만나지 않는 직선들의 방향은 좁은 범위에 모입니다. 그래도 그 범위는 한 방향으로 줄지 않습니다.
:::

:::check[한 변의 길이를 재지 않고 각만 재어 정삼각형의 변의 길이를 알 수 있는가?]
있습니다. (3)에 의해 세 각이 변의 길이를 정합니다. 세 각이 모두 $\pi/4$이면 [[hyperbolic-triangle-examples|쌍곡 삼각형의 예]]의 (1)에서 $\cosh a = \cos\alpha/(1 - \cos\alpha) = 1 + \sqrt{2}$이고, 변의 길이는 약 $1.5286$입니다.
:::
