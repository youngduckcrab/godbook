---
title: 켤레함수
title_en: Convex Conjugates
aliases: [켤레함수, 볼록 켤레, 펜셸 켤레, 펜셸 부등식, convex conjugate, Fenchel conjugate, Fenchel-Young inequality]
kind: definition
field: optimization
msc: ["90C25", "26B25", "49N15"]
level: undergrad
summary: 기울기마다 그래프 아래에 놓을 수 있는 가장 높은 일차함수의 높이를 적은 함수를 켤레함수라 한다. 켤레함수는 원래 함수가 볼록이 아니어도 닫힌 볼록함수이고, 펜셸 부등식과 함수를 옮기고 늘일 때의 계산 법칙이 성립한다. 닫힌 볼록함수의 켤레함수는 정의역이 공집합이 아니다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, upper-bound-and-supremum, least-upper-bound-property, epigraph-and-closed-convex-function, compact-metric-closed-and-bounded, convex-set, convex-function, inner-product-space, continuity-of-maps-into-rn, rn-identifications-and-concatenation, separation-of-a-point-and-a-closed-convex-set, minimizers-of-closed-convex-functions]
sources:
  - ref: habring-convex-optimization
    loc: "7.1 Fenchel duality, Definition 7.1 p.61, Lemma 7.3 과 증명 pp.61–62, Lemma 7.4 p.62"
    checked: original
    note: "Definition 7.1 은 ±∞ 를 값으로 가질 수 있는 함수의 켤레를 쌍대공간 위의 함수로 정의한다. 이 항목은 표준내적을 써서 ℝⁿ 위에서 정의하고, 상한이 실수인 점만 모아 켤레함수의 정의역으로 삼는다. Lemma 7.3 은 정의역이 공집합이 아닌 볼록함수의 켤레가 볼록이고 아래로 반연속이며 어떤 점에서 실수 값을 갖는다는 것이다. 앞의 두 성질은 일차함수들의 상한이라는 데서 얻고 아래로 반연속은 연습으로 남긴다. (2)가 이것이다. 실수 값을 갖는 점은 부분기울기가 있는 점이 있다는 정리를 다른 책에서 인용해 얻는다. (6)의 (i)은 함수가 닫힌 볼록함수일 때 분리 정리로 직접 증명한다. Lemma 7.4 는 (3)이고 증명은 연습이다."
  - ref: chewi-lectures-on-optimization
    loc: "9 Fenchel duality, Definition 9.1 과 그 다음 문단 p.67, 9.2 Duality correspondences, Theorem 9.6 의 첫 부등식 p.72"
    checked: original
    note: "Definition 9.1 은 볼록이라고 가정하지 않은 함수의 켤레를 정의하고, 다음 문단은 켤레가 아핀 함수들의 상한이므로 늘 볼록이고 아래로 반연속이라고 적는다. (2)의 증명은 같은 길이다. Theorem 9.6 의 첫 부등식이 (3)이다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.3 Extended-real-valued functions and conjugacy p.5, Appendix B, Table B1 의 1–4행과 8행 p.49, Table B2 의 5행 p.50, Appendix C, Example C.7 p.54"
    checked: original
    note: "2.3 은 켤레의 값의 부호를 바꾼 것이 그래프 아래에 놓이는 일차함수의 가장 큰 상수항이라고 적는다. (1)의 (i)이 이것이다. Table B1 의 1–4행은 (5)의 (i), (iii), (iv), (ii)에 해당하고(2행은 a 의 부호가 반대이다), 표의 주는 이 행들이 켤레의 정의에서 나온다고 적는다. 8행은 가역행렬로 변수를 바꾸는 법칙이고, 행렬이 rI_n 이고 평행이동이 없는 경우가 (5)의 (v)이다. 반례 '켤레함수의 정의역이 닫힌집합이 아닌 예'는 Table B2 의 5행에서 α 가 1/2 인 함수를 2 로 나눈 것이고, Example C.7 의 함수와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 위로 유계, 상한, 하한은 [[upper-bound-and-supremum|상한과 하한]]의 것이고, $\operatorname{epi} f$와 닫힌 볼록함수는 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 것이다. 유계 집합은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 집합이고 $f : K \to \mathbb{R}$는 함수이다. $K$나 $f$가 볼록이라고 가정하지 않는다.

**켤레함수.** $\langle z, x \rangle - f(x)$($x \in K$)의 꼴인 실수 전체의 집합이 위로 유계인 $z$를 모두 모아
$$
\begin{aligned}
&K^{\star} = \{z \in \mathbb{R}^n : \\
&\quad \{\langle z, x \rangle - f(x) : x \in K\} \text{는} \\
&\quad \text{위로 유계}\}
\end{aligned}
$$
로 정한다. $K^{\star}$는 공집합일 수 있다. $K^{\star} \ne \emptyset$일 때,
$$
\begin{aligned}
&f^{\star}(z) \\
&\quad = \sup\,\{\langle z, x \rangle - f(x) : x \in K\}
\end{aligned}
$$
로 정한 함수 $f^{\star} : K^{\star} \to \mathbb{R}$를 $f$의 **켤레함수**(convex conjugate)라 한다. 집합이 공집합이 아니고 위로 유계이므로 상한은 [[least-upper-bound-property|최소상계 성질]]에 의해 있다. $K^{\star} = \emptyset$이면 $f$의 켤레함수를 정하지 않는다.

**기호.** $K^{\star}$는 집합 $K$만이 아니라 $f$로 정해진다. 두 함수를 함께 다룰 때는 정의역을 $f : K \to \mathbb{R}$, $g : D \to \mathbb{R}$처럼 서로 다른 글자로 쓰고, $K$와 $D$가 같은 집합이더라도 $K^{\star}$는 $f$의 것, $D^{\star}$는 $g$의 것으로 읽는다. 이 별은 언어의 별 $L^{\star}$나 최적해 $x^*$의 별과 다른 기호이고, 켤레함수는 켤레복소수와 다른 말이다.

**$\mathbb{R}$ 위의 함수.** $K \subseteq \mathbb{R}$이면 $x$를 $xe_1 \in \mathbb{R}^1$로 바꾸어 이 말을 쓰고, $ze_1$을 실수 $z$와 같은 것으로 본다. 곧 $K^{\star}$는 $\{zx - f(x) : x \in K\}$가 위로 유계인 실수 $z$ 전체의 집합이고, $f^{\star}(z)$는 그 상한이다.

다음이 성립한다.

1. (그래프 아래의 일차함수로 읽기)
   - (i) $z \in \mathbb{R}^n$과 실수 $\beta$에 대하여, $z \in K^{\star}$이고 $f^{\star}(z) \le \beta$인 것은 정확히 모든 $x \in K$에서 $\langle z, x \rangle - \beta \le f(x)$일 때이다.
   - (ii) $z \in K^{\star}$인 것은 정확히 $\{f(x) - \langle z, x \rangle : x \in K\}$가 아래로 유계일 때이고, 이때 이 집합의 하한은 $-f^{\star}(z)$이다. 특히 $0_{\mathbb{R}^n} \in K^{\star}$인 것은 정확히 $f$의 값의 집합이 아래로 유계일 때이고, 이때 $f$의 값의 집합의 하한은 $-f^{\star}(0_{\mathbb{R}^n})$이다.
2. (켤레함수는 닫힌 볼록함수) $K^{\star} \ne \emptyset$이면 $f^{\star} : K^{\star} \to \mathbb{R}$는 닫힌 볼록함수이다. 특히 $K^{\star}$는 [[convex-set|볼록집합]]이다.
3. (펜셸 부등식, Fenchel's inequality) $x \in K$이고 $z \in K^{\star}$이면 $\langle z, x \rangle \le f(x) + f^{\star}(z)$이다.
4. (작은 함수의 켤레함수가 크다) $D \subseteq \mathbb{R}^n$이고 $g : D \to \mathbb{R}$라 하자. $K \subseteq D$이고 모든 $x \in K$에서 $g(x) \le f(x)$이면, $D^{\star} \subseteq K^{\star}$이고 모든 $z \in D^{\star}$에서 $f^{\star}(z) \le g^{\star}(z)$이다.
5. (계산 법칙) $c$는 실수, $s$는 양수, $r$는 $0$이 아닌 실수이고 $a \in \mathbb{R}^n$이라 하자. 아래의 $D$와 $g : D \to \mathbb{R}$에 대하여 다음이 성립한다. $K^{\star} = \emptyset$이면 $D^{\star} = \emptyset$이고, 값의 등식은 모든 $z \in D^{\star}$에서 성립한다.
   - (i) $D = K$, $g(x) = f(x) + c$이면 $D^{\star} = K^{\star}$이고 $g^{\star}(z) = f^{\star}(z) - c$이다.
   - (ii) $D = K$, $g(x) = sf(x)$이면 $D^{\star} = \{sw : w \in K^{\star}\}$이고 $g^{\star}(z) = sf^{\star}(s^{-1}z)$이다.
   - (iii) $D = \{y + a : y \in K\}$, $g(x) = f(x - a)$이면 $D^{\star} = K^{\star}$이고 $g^{\star}(z) = f^{\star}(z) + \langle z, a \rangle$이다.
   - (iv) $D = K$, $g(x) = f(x) + \langle a, x \rangle$이면 $D^{\star} = \{w + a : w \in K^{\star}\}$이고 $g^{\star}(z) = f^{\star}(z - a)$이다.
   - (v) $D = \{x \in \mathbb{R}^n : rx \in K\}$, $g(x) = f(rx)$이면 $D^{\star} = \{rw : w \in K^{\star}\}$이고 $g^{\star}(z) = f^{\star}(r^{-1}z)$이다.
6. (켤레함수가 있을 조건)
   - (i) $f$가 닫힌 볼록함수이면 $K^{\star} \ne \emptyset$이다.
   - (ii) $\operatorname{epi} f$가 닫힌집합이고 $K$가 유계이면 $K^{\star} = \mathbb{R}^n$이고, 모든 $z \in \mathbb{R}^n$에서 $f^{\star}(z)$는 $\{\langle z, x \rangle - f(x) : x \in K\}$의 최댓값이다. $f$가 볼록이라고 가정하지 않는다.
7. (작은 예)
   - (i) $p \in \mathbb{R}^n$이고 $K = \{p\}$이면 $K^{\star} = \mathbb{R}^n$이고 $f^{\star}(z) = \langle z, p \rangle - f(p)$이다.
   - (ii) $a \in \mathbb{R}^n$이고 $c$가 실수이며 $K = \mathbb{R}^n$, $f(x) = \langle a, x \rangle + c$이면 $K^{\star} = \{a\}$이고 $f^{\star}(a) = -c$이다.
   - (iii) $K = \mathbb{R}$, $f(x) = -x^2$이면 $K^{\star} = \emptyset$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. Boundedness above, suprema and infima, the epigraph $\operatorname{epi} f$, closed convex functions and bounded sets are those defined earlier. Let $K \subseteq \mathbb{R}^n$ be a nonempty set and $f : K \to \mathbb{R}$ a function. Neither $K$ nor $f$ is assumed to be convex.

**Conjugate.** Collect all $z$ for which the set of real numbers of the form $\langle z, x \rangle - f(x)$ ($x \in K$) is bounded above:
$$
\begin{aligned}
&K^{\star} = \{z \in \mathbb{R}^n : \\
&\quad \{\langle z, x \rangle - f(x) : x \in K\} \text{ is} \\
&\quad \text{bounded above}\} .
\end{aligned}
$$
The set $K^{\star}$ may be empty. When $K^{\star} \ne \emptyset$, the function $f^{\star} : K^{\star} \to \mathbb{R}$ given by
$$
\begin{aligned}
&f^{\star}(z) \\
&\quad = \sup\,\{\langle z, x \rangle - f(x) : x \in K\}
\end{aligned}
$$
is called the **convex conjugate** of $f$. The set is nonempty and bounded above, so the supremum exists by the least-upper-bound property. If $K^{\star} = \emptyset$, the conjugate of $f$ is not defined.

**Notation.** $K^{\star}$ is determined by $f$, not by the set $K$ alone. When two functions are treated together, their domains are written with different letters, as in $f : K \to \mathbb{R}$ and $g : D \to \mathbb{R}$, and even if $K$ and $D$ are the same set, $K^{\star}$ is read as belonging to $f$ and $D^{\star}$ as belonging to $g$. This star is different from the star $L^{\star}$ of a language and from the one in an optimal solution $x^*$, and a conjugate function is a different notion from a complex conjugate.

**Functions on $\mathbb{R}$.** If $K \subseteq \mathbb{R}$, the term is used after replacing $x$ by $xe_1 \in \mathbb{R}^1$, and $ze_1$ is identified with the real number $z$. That is, $K^{\star}$ is the set of all real $z$ for which $\{zx - f(x) : x \in K\}$ is bounded above, and $f^{\star}(z)$ is the supremum of that set.

The following hold.

1. (Reading it through linear functions below the graph)
   - (i) For $z \in \mathbb{R}^n$ and a real number $\beta$, one has $z \in K^{\star}$ and $f^{\star}(z) \le \beta$ if and only if $\langle z, x \rangle - \beta \le f(x)$ for all $x \in K$.
   - (ii) $z \in K^{\star}$ if and only if $\{f(x) - \langle z, x \rangle : x \in K\}$ is bounded below, and then the infimum of this set is $-f^{\star}(z)$. In particular $0_{\mathbb{R}^n} \in K^{\star}$ if and only if the set of values of $f$ is bounded below, and then the infimum of the set of values of $f$ is $-f^{\star}(0_{\mathbb{R}^n})$.
2. (Conjugates are closed convex functions) If $K^{\star} \ne \emptyset$, then $f^{\star} : K^{\star} \to \mathbb{R}$ is a closed convex function. In particular $K^{\star}$ is a convex set.
3. (Fenchel's inequality) If $x \in K$ and $z \in K^{\star}$, then $\langle z, x \rangle \le f(x) + f^{\star}(z)$.
4. (Smaller functions have larger conjugates) Let $D \subseteq \mathbb{R}^n$ and $g : D \to \mathbb{R}$. If $K \subseteq D$ and $g(x) \le f(x)$ for all $x \in K$, then $D^{\star} \subseteq K^{\star}$ and $f^{\star}(z) \le g^{\star}(z)$ for all $z \in D^{\star}$.
5. (Calculation rules) Let $c$ be real, $s$ positive, $r$ a nonzero real number and $a \in \mathbb{R}^n$. For the $D$ and $g : D \to \mathbb{R}$ below the following hold. If $K^{\star} = \emptyset$ then $D^{\star} = \emptyset$, and the equalities of values hold for all $z \in D^{\star}$.
   - (i) If $D = K$ and $g(x) = f(x) + c$, then $D^{\star} = K^{\star}$ and $g^{\star}(z) = f^{\star}(z) - c$.
   - (ii) If $D = K$ and $g(x) = sf(x)$, then $D^{\star} = \{sw : w \in K^{\star}\}$ and $g^{\star}(z) = sf^{\star}(s^{-1}z)$.
   - (iii) If $D = \{y + a : y \in K\}$ and $g(x) = f(x - a)$, then $D^{\star} = K^{\star}$ and $g^{\star}(z) = f^{\star}(z) + \langle z, a \rangle$.
   - (iv) If $D = K$ and $g(x) = f(x) + \langle a, x \rangle$, then $D^{\star} = \{w + a : w \in K^{\star}\}$ and $g^{\star}(z) = f^{\star}(z - a)$.
   - (v) If $D = \{x \in \mathbb{R}^n : rx \in K\}$ and $g(x) = f(rx)$, then $D^{\star} = \{rw : w \in K^{\star}\}$ and $g^{\star}(z) = f^{\star}(r^{-1}z)$.
6. (When the conjugate exists)
   - (i) If $f$ is a closed convex function, then $K^{\star} \ne \emptyset$.
   - (ii) If $\operatorname{epi} f$ is closed and $K$ is bounded, then $K^{\star} = \mathbb{R}^n$ and for every $z \in \mathbb{R}^n$ the number $f^{\star}(z)$ is the maximum of $\{\langle z, x \rangle - f(x) : x \in K\}$. Here $f$ is not assumed to be convex.
7. (Small examples)
   - (i) If $p \in \mathbb{R}^n$ and $K = \{p\}$, then $K^{\star} = \mathbb{R}^n$ and $f^{\star}(z) = \langle z, p \rangle - f(p)$.
   - (ii) If $a \in \mathbb{R}^n$, $c$ is real, $K = \mathbb{R}^n$ and $f(x) = \langle a, x \rangle + c$, then $K^{\star} = \{a\}$ and $f^{\star}(a) = -c$.
   - (iii) If $K = \mathbb{R}$ and $f(x) = -x^2$, then $K^{\star} = \emptyset$.
:::

## 직관

그래프 아래에서 기울기가 $z$로 정해진 평평한 판을 들어 올린다고 해 봅시다. 어느 순간 판은 그래프에 막혀 더 올라가지 못합니다. 그때 판이 원점 위를 지나는 높이에 음의 부호를 붙인 수가 $f^{\star}(z)$입니다. (1)의 (i)이 이 그림을 식으로 적은 것입니다. $\langle z, x \rangle - \beta$는 기울기가 $z$이고 원점에서의 높이가 $-\beta$인 판이고, $f^{\star}(z)$는 판을 그래프 아래에 두는 $\beta$ 가운데 가장 작은 것입니다.

어떤 기울기에서는 판을 아무리 내려도 그래프 아래에 놓을 수 없습니다. 그런 기울기는 $K^{\star}$에서 빠집니다. 그래서 $K^{\star}$는 그래프 아래에 놓을 수 있는 판의 기울기를 모은 집합입니다. $-x^2$처럼 양쪽으로 끝없이 떨어지는 그래프에는 받칠 판이 하나도 없습니다. 볼록함수가 정의역의 가장자리에서 튀지 않으면, 곧 닫힌 볼록함수이면 적어도 하나는 있다는 것이 (6)의 (i)입니다.

가격으로 읽을 수도 있습니다. 물건 $x$를 만드는 비용이 $f(x)$이고 한 단위의 가격이 $z$이면, $\langle z, x \rangle - f(x)$는 이익이고 $f^{\star}(z)$는 가격이 $z$일 때 이익의 상한입니다. 비용이 줄면 이익은 줄지 않으므로 (4)가 성립하고, 고정 비용이 $c$만큼 늘면 이익은 $c$만큼 줄어서 (5)의 (i)이 됩니다. 비용 함수가 어떤 모양이든 이익의 상한은 가격의 볼록함수입니다. 생산량을 하나로 정하면 이익은 가격의 일차식이고, 일차식들의 상한은 볼록이기 때문입니다.

한 변수의 함수에서 이계도함수가 양수일 때 쓰는 [[legendre-transform|르장드르 변환]]도 같은 생각에서 나옵니다. 거기서는 도함수의 방정식을 풀어 점을 찾지만, 여기서는 상한을 쓰므로 함수가 미분가능할 필요도 볼록일 필요도 없습니다.

## 성질의 증명

:::proof
$z \in \mathbb{R}^n$에 대하여 $E_z = \{\langle z, x \rangle - f(x) : x \in K\}$로 쓴다. $K \ne \emptyset$이므로 $E_z \ne \emptyset$이다. "이어 붙이기 (4)"는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)이다.

**(1).** 모든 $x \in K$에서 $\langle z, x \rangle - \beta \le f(x)$라는 것은 $\beta$가 $E_z$의 상계라는 것이다. 상계가 있으면 $E_z$는 위로 유계이고 상한은 그 상계 이하이다. 거꾸로 $z \in K^{\star}$이고 $f^{\star}(z) \le \beta$이면 $\beta$는 상한 이상이므로 상한과 하한의 (4)에 의해 상계이다. 이것이 (i)이다. $\{f(x) - \langle z, x \rangle : x \in K\}$는 $E_z$의 원소의 부호를 바꾼 것 전체이다. $\beta$가 $E_z$의 상계인 것은 정확히 $-\beta$가 이 집합의 하계일 때이므로, 한쪽이 위로 유계인 것과 다른 쪽이 아래로 유계인 것이 같고 가장 작은 상계는 가장 큰 하계에 대응한다. $z = 0_{\mathbb{R}^n}$이면 이 집합은 $f$의 값의 집합이다.

**(2).** $x \in K$마다 $z \in \mathbb{R}^n$에서의 값이 $\langle z, x \rangle - f(x)$인 함수 $u_x : \mathbb{R}^n \to \mathbb{R}$를 생각한다. [[inner-product-space|내적공간]]의 (1)에 의해 $u_x$는 아핀 함수이므로 [[convex-function|볼록함수]]의 (5)의 (i)에 의해 볼록이고, [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 사상의 연속]]의 (2), (3), (4)의 (i)에 의해 연속이다. $\mathbb{R}^n$은 닫힌집합이므로 닫힌 볼록함수의 (4)의 (i)에 의해 $u_x$는 닫힌 볼록함수이다. $K^{\star}$는 $\{u_x(z) : x \in K\}$가 위로 유계인 $z$ 전체이고 $f^{\star}(z)$는 그 상한이다. $K^{\star} \ne \emptyset$이므로 닫힌 볼록함수의 (6)에 의해 $f^{\star}$는 닫힌 볼록함수이다.

**(3).** $\langle z, x \rangle - f(x)$는 $E_z$의 원소이므로 그 상한 $f^{\star}(z)$ 이하이다.

**(4).** $z \in D^{\star}$라 하자. $x \in K$이면 $x \in D$이므로, $g$에 대한 (3)에 의해 $\langle z, x \rangle - f(x) \le \langle z, x \rangle - g(x) \le g^{\star}(z)$이다. (1)의 (i)에 $\beta = g^{\star}(z)$를 쓰면 $z \in K^{\star}$이고 $f^{\star}(z) \le g^{\star}(z)$이다.

**(5).** $E$가 공집합이 아닌 실수의 집합이고 $q > 0$, $d$가 실수일 때, $\beta$가 $E$의 상계인 것은 정확히 $q\beta + d$가 $\{qt + d : t \in E\}$의 상계일 때이다. 따라서 한쪽이 위로 유계이면 다른 쪽도 그렇고, 이때 $\{qt + d : t \in E\}$의 상한은 $q\sup E + d$이다. 이것을 "늘이고 옮기기"라 부르자. $g$에 대한 집합 $\{\langle z, x \rangle - g(x) : x \in D\}$를 $G_z$로 쓰고, 이것을 $E_w$ 꼴의 집합으로 나타낸다.

- (i) $\langle z, x \rangle - g(x) = \langle z, x \rangle - f(x) - c$이므로 $G_z = \{t - c : t \in E_z\}$이다.
- (ii) $\langle z, x \rangle - sf(x) = s(\langle s^{-1}z, x \rangle - f(x))$이므로 $G_z = \{st : t \in E_{s^{-1}z}\}$이다.
- (iii) $x = y + a$($y \in K$)이면 $\langle z, x \rangle - f(x - a) = \langle z, y \rangle - f(y) + \langle z, a \rangle$이므로 $G_z = \{t + \langle z, a \rangle : t \in E_z\}$이다.
- (iv) $\langle z, x \rangle - f(x) - \langle a, x \rangle = \langle z - a, x \rangle - f(x)$이므로 $G_z = E_{z - a}$이다.
- (v) $x \in D$에 $y = rx \in K$를 대응시키는 것은 $D$에서 $K$로의 전단사이고 $\langle z, x \rangle - f(rx) = \langle r^{-1}z, y \rangle - f(y)$이므로 $G_z = E_{r^{-1}z}$이다.

어느 경우이든 늘이고 옮기기에 의해, $z \in D^{\star}$인 것은 정확히 (i)과 (iii)에서 $z \in K^{\star}$, (ii)에서 $s^{-1}z \in K^{\star}$, (iv)에서 $z - a \in K^{\star}$, (v)에서 $r^{-1}z \in K^{\star}$일 때이고, 상한은 적힌 값이다.

**(6)의 (i).** $f$가 닫힌 볼록함수라 하고 $x_1 \in K$를 하나 잡자. $P = x_1 \frown (f(x_1) - 1)e_1$은 $\operatorname{epi} f$에 들지 않는다(이어 붙이기 (4)의 (i)). $\operatorname{epi} f$는 공집합이 아닌 닫힌 볼록집합이다(닫힌 볼록함수의 (1)). [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]의 (1)에 의해, $a \in \mathbb{R}^n$과 실수 $\alpha$, $\beta$가 있어 $a \frown (-\alpha)e_1$과 $\operatorname{epi} f$의 원소의 내적은 모두 $\beta$ 이하이고 $P$와의 내적은 $\beta$보다 크다. 이어 붙이기 (4)의 (iii)으로 풀어 쓰면 모든 $x \in K$에서
$$
\begin{aligned}
&\langle a, x \rangle - \alpha f(x) \le \beta \\
&\quad < \langle a, x_1 \rangle - \alpha(f(x_1) - 1)
\end{aligned}
$$
이다. $x = x_1$로 두면 $0 < \alpha$를 얻는다. 첫 부등식을 $\alpha$로 나누면 모든 $x \in K$에서 $\langle \alpha^{-1}a, x \rangle - \alpha^{-1}\beta \le f(x)$이므로 (1)의 (i)에 의해 $\alpha^{-1}a \in K^{\star}$이다.

**(6)의 (ii).** $z \in \mathbb{R}^n$이라 하고 $h(x) = f(x) - \langle z, x \rangle$로 $h : K \to \mathbb{R}$를 정하자. $x$에서의 값이 $-\langle z, x \rangle$인 함수 $\mathbb{R}^n \to \mathbb{R}$는 연속이므로 닫힌 볼록함수의 (4)의 (i)과 (5)의 (i)에 의해 $\operatorname{epi} h$는 닫힌집합이다. $K$가 유계이므로 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 (1)에 의해 $h$는 최소점 $p$를 갖는다. 모든 $x \in K$에서 $\langle z, x \rangle - f(x) = -h(x) \le -h(p) = \langle z, p \rangle - f(p)$이므로 $z \in K^{\star}$이고 $f^{\star}(z)$는 $E_z$의 최댓값이다.

**(7).** (i)에서 $E_z$는 원소가 $\langle z, p \rangle - f(p)$ 하나인 집합이다. (ii)에서 $\langle z, x \rangle - f(x) = \langle z - a, x \rangle - c$이다. $z = a$이면 $E_z = \{-c\}$이다. $z \ne a$이면 $x = t(z - a)$($t$는 실수)에서의 값 $t\lVert z - a \rVert^2 - c$가 위로 유계가 아니다. (iii)에서 $zx + x^2 = x(x + z)$이고, $x > |z| + 1$이면 $x + z > 1$이어서 이 값은 $x$보다 크다. 따라서 어떤 $z$에서도 위로 유계가 아니다.
:::

## 예시와 반례

:::example[점 세 개 위의 함수]
$K = \{0, 1, 3\} \subseteq \mathbb{R}$이고 $f(0) = 1$, $f(1) = 0$, $f(3) = 2$라 합시다. $zx - f(x)$의 값은 $-1$, $z$, $3z - 2$ 세 개이므로 $K^{\star} = \mathbb{R}$이고
$$
f^{\star}(z) = \max\{-1,\ z,\ 3z - 2\}
$$
입니다. $z \le -1$이면 $-1$, $-1 \le z \le 1$이면 $z$, $1 \le z$이면 $3z - 2$입니다. $f$는 점 세 개에서만 정의된 함수이지만 켤레함수는 $\mathbb{R}$ 전체에서 정의된 볼록함수이고, 꺾이는 곳의 기울기 $z = -1$, $z = 1$은 그래프의 이웃한 두 점을 이은 선분의 기울기입니다.
:::

:::example[반직선 위의 제곱]
$K = \{x \in \mathbb{R} : x \ge 0\}$이고 $f(x) = x^2$이라 합시다. $zx - x^2 = \tfrac{1}{4}z^2 - (x - \tfrac{1}{2}z)^2$입니다. $z \ge 0$이면 $x = \tfrac{1}{2}z$가 $K$에 들므로 $f^{\star}(z) = \tfrac{1}{4}z^2$이고, $z < 0$이면 $x \ge 0$에서 $zx - x^2 \le 0$이고 $x = 0$에서 $0$이므로 $f^{\star}(z) = 0$입니다. 정의역을 $\mathbb{R}$로 넓히면 $z < 0$에서도 $\tfrac{1}{4}z^2$이 됩니다. 정의역이 넓어지면 켤레함수는 줄어들지 않는다는 (4)의 모습입니다.
:::

:::counterexample[켤레함수의 정의역이 닫힌집합이 아닌 예]
$K = \{x \in \mathbb{R} : x \ge 0\}$에서 $f(x) = -\sqrt{x}$는 닫힌 볼록함수의 (7)의 (iv)에 의해 닫힌 볼록함수입니다. $t = \sqrt{x}$로 두면 $zx - f(x) = zt^2 + t$이고 $t$는 $0$ 이상의 모든 실수입니다. $z \ge 0$이면 이 값은 $t$ 이상이어서 위로 유계가 아닙니다. $z < 0$이면
$$
\begin{aligned}
zt^2 + t &= z\bigl(t + \tfrac{1}{2z}\bigr)^2 - \tfrac{1}{4z} \\
&\le -\tfrac{1}{4z}
\end{aligned}
$$
이고 등호는 $t = -\tfrac{1}{2z} > 0$에서 성립합니다. 따라서 $K^{\star} = \{z : z < 0\}$이고 $f^{\star}(z) = -\tfrac{1}{4z}$입니다. $K$는 닫힌집합이지만 $K^{\star}$는 아닙니다. (2)가 말하는 것은 에피그래프가 닫혀 있다는 것뿐입니다.
:::

## 확인 질문

:::check[꺾인 함수의 켤레함수]
$\mathbb{R}$에서 $f(x) = \max\{x, 2x - 1\}$의 켤레함수의 정의역과 값은 무엇입니까?

---

$K^{\star} = [1, 2]$이고 $f^{\star}(z) = z - 1$입니다. $x \le 1$이면 $f(x) = x$, $x \ge 1$이면 $f(x) = 2x - 1$입니다. $z < 1$이면 $x$가 한없이 작아질 때, $z > 2$이면 $x$가 한없이 커질 때 $zx - f(x)$가 위로 유계가 아닙니다. $1 \le z \le 2$이면 $zx - f(x)$는 $x \le 1$에서 $(z - 1)x$, $x \ge 1$에서 $(z - 2)x + 1$이므로 $x = 1$에서 가장 크고 그 값은 $z - 1$입니다.
:::

:::check[평면 안의 직선에서만 정의된 함수]
$K = \{x \in \mathbb{R}^2 : x_2 = 0\}$이고 $f(x) = x_1^2$이면 $K^{\star}$와 $f^{\star}$는 무엇입니까?

---

$K^{\star} = \mathbb{R}^2$이고 $f^{\star}(z) = \tfrac{1}{4}z_1^2$입니다. $x \in K$이면 $\langle z, x \rangle - f(x) = z_1x_1 - x_1^2$이고, 이것은 $x_1 = \tfrac{1}{2}z_1$에서 가장 큽니다. $K$의 점에서는 $z_2$가 내적에 나타나지 않으므로 $z_2$를 어떻게 바꾸어도 값이 같습니다.
:::
