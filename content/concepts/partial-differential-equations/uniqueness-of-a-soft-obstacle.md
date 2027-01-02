---
title: 먼 곳 모양이 정하는 물체
title_en: The Obstacle Is Determined by the Far Field
aliases: [부드러운 물체의 유일성, 역산란 문제의 유일성, 쉬퍼의 정리, uniqueness of a sound-soft obstacle, Schiffer's theorem, uniqueness in inverse obstacle scattering]
kind: theorem
field: partial-differential-equations
msc: ["35R30", "35P25", "76Q05"]
level: grad
summary: 부드러운 물체에 여러 방향의 평면파를 비추어 얻은 산란 진폭이 물체를 하나로 정한다는 것을 증명한다. 물체가 들어 있는 공의 크기를 알면 유한개의 방향으로 충분하고, 파장이 그 공의 지름보다 길면 한 방향으로 충분하다.
requires: [scattering-amplitude-and-cross-sections, combined-field-integral-equation, rellich-lemma-for-the-helmholtz-equation, analyticity-of-helmholtz-solutions, helmholtz-representation-formula, bounded-domain-with-smooth-boundary, vanishing-boundary-values-criterion, dirichlet-eigenvalues-of-a-bounded-open-set, min-max-and-domain-monotonicity, helmholtz-equation-in-a-ball, union-of-connected-sets]
proof: full
sources:
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2.2절 정리 2.6과 그 증명 pp.6–7"
    checked: original
    note: "평면에서 파수가 실수가 아닐 때의 유일성을, 두 물체 가운데 하나의 바깥에만 있는 부분에서 전체 파동이 경계값 0 의 해가 된다는 방법으로 증명한다. 이 방법의 뼈대를 공간과 양의 파수로 옮겼다. 출처는 p.6 에서 양의 파수에서 진폭 하나로 물체가 정해지는지는 오래 풀리지 않은 문제라고 적고, p.7 에서 그 부분에 뾰족한 곳이 있을 수 있다고 주의한다. 유한개와 무한개의 방향에 대한 (1)–(3)과 그 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 증명의 부호와 상수, 예시의 값을 다시 계산했다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이다. $D_1, D_2 \subset \mathbb{R}^3$은 공집합이 아닌 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $E_j = \mathbb{R}^3 - \overline{D_j}$는 연결이다. 둘 다 부드러운 벽을 가진 물체이고, 파수 $k > 0$일 때의 산란 진폭([[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]])을 $A_j(\hat{x}, d; k)$로 쓴다. $k$와 $d$에서 두 진폭이 같다는 것은 모든 $\hat{x} \in \mathbb{S}^2$에서 $A_1(\hat{x}, d; k) = A_2(\hat{x}, d; k)$라는 뜻이다. 다음이 성립한다.

1. (**파수 하나, 무한히 많은 방향**) 한 $k > 0$과 무한히 많은 $d \in \mathbb{S}^2$에서 두 진폭이 같으면 $D_1 = D_2$이다.
2. (**파수 하나, 유한개의 방향**) $R > 0$이고 $D_1, D_2 \subseteq B(0, R)$이라 하자. $x_{l,i}$를 [[helmholtz-equation-in-a-ball|공에서의 헬름홀츠 방정식]]의 것이라 하고
   $$
   N(k) = \sum_{(l, i)\,:\,x_{l,i} \le kR}(2l + 1)
   $$
   로 둔다. 이것은 $B(0, R)$의 디리클레 고윳값 가운데 $k^2$ 이하인 것을 거듭해 센 개수이다. 한 $k$와 서로 다른 $N(k) + 1$개의 $d$에서 두 진폭이 같으면 $D_1 = D_2$이다. 특히 $kR < \pi$이면 한 방향으로 충분하다.
3. (**무한히 많은 파수**) $(0, k_1]$의 무한히 많은 $k$마다 두 진폭이 같은 $d$가 적어도 하나씩 있으면 $D_1 = D_2$이다. $d$는 $k$에 따라 달라도 된다.
:::

:::english
The space dimension is $3$. Let $D_1, D_2 \subset \mathbb{R}^3$ be nonempty bounded open sets with smooth boundary whose exteriors $E_j = \mathbb{R}^3 - \overline{D_j}$ are connected. Both are sound-soft obstacles, and $A_j(\hat{x}, d; k)$ denotes the scattering amplitude at the wave number $k > 0$. We say that the amplitudes agree for $k$ and $d$ if $A_1(\hat{x}, d; k) = A_2(\hat{x}, d; k)$ for all $\hat{x} \in \mathbb{S}^2$. The following hold.

1. (**One wave number, infinitely many directions**) If the amplitudes agree for one $k > 0$ and infinitely many $d \in \mathbb{S}^2$, then $D_1 = D_2$.
2. (**One wave number, finitely many directions**) Let $R > 0$ and $D_1, D_2 \subseteq B(0, R)$. With $x_{l,i}$ from the item on the Helmholtz equation in a ball put
   $$
   N(k) = \sum_{(l, i)\,:\,x_{l,i} \le kR}(2l + 1) ,
   $$
   the number of Dirichlet eigenvalues of $B(0, R)$ that are at most $k^2$, counted with multiplicity. If the amplitudes agree for one $k$ and $N(k) + 1$ distinct $d$, then $D_1 = D_2$. In particular one direction suffices if $kR < \pi$.
3. (**Infinitely many wave numbers**) If for infinitely many $k \in (0, k_1]$ there is at least one $d$ for which the amplitudes agree, then $D_1 = D_2$. The direction $d$ may depend on $k$.
:::

## 직관

어둠 속의 물체에 소리를 비추어 메아리만 듣고 그 모양을 알 수 있을까요? 두 물체가 모든 메아리에서 같은 답을 준다면 두 물체는 같은 것일까요?

메아리가 먼 곳에서 같으면 물체 바깥의 파동도 같습니다. 그런데 두 물체가 다르면 어느 한쪽에만 속하는 살점이 있습니다. 첫째 물체에는 들어 있고 둘째 물체에는 들어 있지 않은 부분을 봅시다. 둘째 물체의 파동은 그 부분을 자유롭게 지나갑니다. 그 부분의 바깥 껍질에서는 첫째 물체의 벽 때문에 파동이 $0$이고, 안쪽 껍질에서는 둘째 물체의 벽 때문에 $0$입니다. 그러므로 그 살점은 벽으로 둘러싸인 방이고, 들어오는 평면파마다 그 방에서 공명하는 소리가 생깁니다.

방 하나가 한 진동수에서 낼 수 있는 공명의 가짓수는 유한합니다. 서로 다른 방향의 평면파는 서로 다른 공명을 만들기 때문에, 방향의 수가 그 가짓수를 넘으면 모순입니다. 방이 작으면 낮은 진동수의 공명은 하나도 없습니다. 그때에는 한 방향이면 됩니다.

이 정리는 물체를 찾는 방법을 주지 않습니다. 답이 많아야 하나라는 것만 말합니다. 진폭을 조금 잘못 재었을 때 모양이 얼마나 틀리는지도 말하지 않습니다.

## 증명

:::idea
두 물체가 다르다고 하고, 하나의 바깥에 있으면서 다른 하나에 가려진 열린집합 $D_*$를 찾는다. 평면파마다 $D_*$에서 경계값이 $0$인 헬름홀츠 방정식의 해가 생기고, 방향이 다르면 이 해들이 일차독립이다. 고유공간의 차원이 유한하다는 것과 모순이다.
:::

:::hint[1]
$G$를 $\mathbb{R}^3 - (\overline{D_1} \cup \overline{D_2})$에 포함되고 먼 곳을 담는 가장 큰 연결 열린집합이라 하고, $G$에서 두 전체 파동이 같다는 것을 보인다. $G$의 경계점은 $\partial D_1$이나 $\partial D_2$에 있다.
:::

:::hint[2]
$D_*$에서 일차종속이면 해석성에 의해 $E_2$ 전체에서 그렇다. 그러면 평면파의 일차결합이 먼 곳에서 방사하는 해가 된다.
:::

:::proof
$k$와 $d$에서 두 진폭이 같을 때 물체 $D_j$의 산란파와 전체 파동을 $u_j^s$, $u_j = \mathsf{p}_d + u_j^s$라 한다. $u_j$는 $\overline{E_j}$에서 연속이고 $\partial D_j$에서 $0$이다.

**준비 1. (열린집합 $D_*$)** $D_1 \ne D_2$라 하자. $\overline{D_1} \cup \overline{D_2} \subset B(0, R_1)$인 $R_1$을 잡고 $U = \{x : \lVert x \rVert > R_1\}$이라 하자. $\mathbb{R}^3 - (\overline{D_1} \cup \overline{D_2})$에 포함되고 $U$를 포함하는 연결 열린집합 전체의 합집합을 $G$라 하면, $G$도 연결 열린집합이다([[union-of-connected-sets|연결집합의 합집합]]의 (1)). 또 $G$와 만나고 $\overline{D_1} \cup \overline{D_2}$와 만나지 않는 연결 열린집합은 $G$에 포함된다(그 항목의 (2)). $F = \mathbb{R}^3 - G$라 하자. $F$는 콤팩트 집합이고 $\overline{D_1} \cup \overline{D_2} \subseteq F$이다.

$F$가 $\overline{D_1}$, $\overline{D_2}$ 둘 다와 같을 수는 없다. 경계가 매끄러운 유계 열린집합의 (2)의 (ii)에 의해 $D_j$의 경계점에는 $\overline{D_j}$ 밖의 점이 얼마든지 가까이 있으므로 $D_j$는 $\overline{D_j}$의 내부이고, 그러면 $D_1 = D_2$이기 때문이다. 번호를 바꾸어 $F \ne \overline{D_2}$라 하자.
$$
D_* = \operatorname{int}F - \overline{D_2}
$$
로 둔다. 유계 열린집합이고 $D_* \subseteq E_2$이다.

(가) $p \in E_2$이고 $p \in \partial G$이면 $p \in \partial D_1$이다. 먼저 $p \in \overline{D_1}$이다. 그렇지 않으면 $p$를 중심으로 하고 $\overline{D_1} \cup \overline{D_2}$와 만나지 않는 열린 공이 $G$와 만나므로 $G$에 포함되고 $p \in G$가 되는데, $G$는 열린집합이므로 $p \in \partial G$와 모순이다. 또 $D_1 \subseteq \operatorname{int}F$이므로 $p \notin D_1$이다.

(나) $D_* \ne \emptyset$이다. $E_2$는 연결이고 공집합이 아닌 열린집합 $G$를 포함한다. $F \ne \overline{D_2}$이므로 $G \ne E_2$이다. 따라서 $G$의 경계점 $p$가 $E_2$에 있고, (가)에 의해 $p \in \partial D_1$이다. $p$의 가까이에 $D_1$의 점이 있고 $E_2$는 열린집합이므로 $D_1 \cap E_2 \ne \emptyset$이다. 이것은 $D_*$에 포함된다.

(다) $p \in \partial D_*$이면 $p \in \partial D_2$이거나, $p \in E_2$이고 $p \in \partial D_1 \cap \partial G$이다. $p \in F$이고 $p \in \overline{E_2}$이다. $p \in E_2$이면 $p \notin D_*$이므로 $p \notin \operatorname{int}F$이고, $p \in \partial F = \partial G$이다. (가)를 쓴다.

**준비 2. ($D_*$의 해)** $k$와 $d$에서 두 진폭이 같다고 하자. [[rellich-lemma-for-the-helmholtz-equation|렐리히 보조정리]]의 (3)에 의해 먼 곳에서 $u_1^s = u_2^s$이고, $G$는 연결이므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (2)에 의해 $G$에서 $u_1 = u_2$이다. $v = u_2|_{D_*}$로 둔다.

$v$는 $\overline{D_*}$까지 연속으로 늘어나고 $\partial D_*$에서 $0$이다. $p \in \partial D_2$에서는 $u_2(p) = 0$이다. (다)의 둘째 경우에는 $u_1(p) = 0$이고, $G$의 점을 따라 $p$로 가면 $u_1$과 $u_2$의 값이 같으므로 연속성에서 $u_2(p) = 0$이다.

$-\mathsf{p}_d|_{\partial D_2}$는 $\mathbb{R}^3$의 매끄러운 함수의 제한이므로 [[combined-field-integral-equation|결합 적분방정식과 바깥 디리클레 문제]]의 (5)에 의해 $u_2$의 일계 편도함수는 $\overline{E_2}$까지 연속으로 늘어나고, $D_*$에서 유계이다. $v$의 실수부와 허수부에 [[vanishing-boundary-values-criterion|경계값이 0 인 함수의 판정]]의 (2)의 (i)을 쓰면 둘 다 $\mathbf{H}^1_0(D_*)$에 든다. $C_c^\infty(D_*)$의 함수를 곱해 부분적분하고, 이 함수들이 주는 원소가 $\mathbf{H}^1_0(D_*)$에서 조밀하다는 것을 쓰면 둘 다
$$
\begin{aligned}
&E_{k^2}(D_*) \\
&\ = \{e \in \mathbf{H}^1_0(D_*) : \text{모든 } w\text{에서} \\
&\qquad \langle \mathsf{D}w, \mathsf{D}e \rangle = k^2\langle w, e \rangle\}
\end{aligned}
$$
에 든다($w$는 $\mathbf{H}^1_0(D_*)$에서 움직인다). 이것은 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 공간이고 유한차원이다. $D_*$는 $k$와 $d$에 따르지 않는다.

**준비 3. (일차독립)** 한 $k$와 서로 다른 방향 $d_1, \dots, d_J$에서 두 진폭이 같다고 하고, $d_j$에서의 $u_2$, $v$를 $u_{2,j}$, $v_j$로 쓰자. $v_1, \dots, v_J$는 $\mathbb{C}$ 위에서 일차독립이다.

복소수 $c_j$에 대하여 $D_*$에서 $\sum_jc_jv_j = 0$이라 하자. $E_2$는 연결이므로 해석성의 (2)에 의해 $E_2$에서 $\sum_jc_ju_{2,j} = 0$이다. 그러면 $E_2$에서 $\sum_jc_j\mathsf{p}_{d_j}$는 산란파의 일차결합과 같으므로 방사하는 해이다. 이것은 $\mathbb{R}^3$ 전체의 해이기도 하므로 [[helmholtz-representation-formula|헬름홀츠 방정식의 표현 공식]]의 (3)에 의해 $\mathbb{R}^3$에서
$$
\sum_{j=1}^{J}c_j\mathsf{p}_{d_j} = 0
$$
이다. $b(s) = (1, s, s^2)$이라 하면 $i \ne j$일 때 $\langle b(s), d_i - d_j \rangle$는 $s$의 영이 아닌 다항식이므로, 모든 $\gamma_j = \langle b(s), d_j \rangle$가 서로 다른 실수 $s$가 있다. 위의 식을 $x = \tau b(s)$에서 읽으면 모든 실수 $\tau$에서 $\sum_jc_je^{ik\gamma_j\tau} = 0$이다. $i$를 고정하고 $e^{-ik\gamma_i\tau}$을 곱해 $[0, T]$에서 평균을 잡으면
$$
\begin{aligned}
&0 = c_i + \sum_{j \ne i}c_j \\
&\quad \cdot \frac{e^{ik(\gamma_j - \gamma_i)T} - 1}{ik(\gamma_j - \gamma_i)T}
\end{aligned}
$$
이다. $T \to \infty$로 보내면 $c_i = 0$이다. $i$는 임의이므로 모든 $c_j = 0$이다.

**1의 증명.** $D_1 \ne D_2$라 하고 $E_{k^2}(D_*)$의 차원을 $N$이라 하자. 두 진폭이 같은 방향에서 서로 다른 $N + 1$개를 고른다. 준비 2에 의해 $v_j$의 실수부와 허수부는 $E_{k^2}(D_*)$에 들므로, $v_1, \dots, v_{N+1}$은 그 복소화에 들고 그 차원은 $\mathbb{C}$ 위에서 $N$이다. 준비 3과 모순이다.

**2의 증명.** $D_1 \ne D_2$라 하자. $\lVert x \rVert > R$인 점 전체는 연결 열린집합이고 $G$와 만나며 $\overline{D_1} \cup \overline{D_2} \subseteq C(0, R)$과 만나지 않으므로 $G$에 포함된다. 따라서 $F \subseteq C(0, R)$이고 $D_* \subseteq \operatorname{int}F \subseteq B(0, R)$이다. $E_{k^2}(D_*)$의 차원은 $D_*$의 디리클레 고윳값 가운데 $k^2$ 이하인 것을 거듭해 센 수 이하이고, [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (3)의 (i)에 의해 이것은 $B(0, R)$에서 같은 방법으로 센 수 이하이다. 공에서의 헬름홀츠 방정식의 (1)의 (i)에 의해 그 수는 $N(k)$이다. 그러므로 (1)의 증명에서 $N(k) + 1$개의 방향이면 모순이 나온다. 가장 작은 $x_{l,i}$는 $\pi$이므로 $kR < \pi$이면 $N(k) = 0$이다.

**3의 증명.** $D_1 \ne D_2$라 하자. 가정의 $k$마다 두 진폭이 같은 $d$가 있으므로, 준비 2와 $J = 1$인 준비 3에 의해 $E_{k^2}(D_*) \ne \{0\}$이다. 그러면 $k_1^2$ 이하인 $D_*$의 디리클레 고윳값이 무한히 많다. 고윳값의 목록은 무한히 커지므로(디리클레 고윳값의 (1)의 (i)) 모순이다.
:::

## 예시와 반례

:::example[필요한 방향의 수]
물체가 반지름이 $R$인 공 안에 있다는 것을 안다고 합시다. $b_l$의 영점을 작은 것부터 셈하면 다음과 같습니다.

| $kR$ | $N(k)$ | 충분한 방향의 수 |
|---|---|---|
| $3$ | $0$ | $1$ |
| $4$ | $1$ | $2$ |
| $5$ | $4$ | $5$ |
| $6$ | $9$ | $10$ |
| $10$ | $46$ | $47$ |

이 수는 이 증명이 주는 충분한 수이지 꼭 필요한 수가 아닙니다. 더 적은 방향으로 물체가 정해지지 않는다는 뜻이 아닙니다.
:::

:::example[파장으로 읽기]
$kR < \pi$는 파장 $\frac{2\pi}{k}$가 $2R$보다 길다는 말입니다. 물체를 담는 공의 지름보다 긴 파장의 소리를 한 번 비추고 모든 방향에서 정확히 들으면 물체가 정해집니다. 낮은 진동수에서는 진폭의 극한에 용량만 남는다는 사실과 어긋나 보이지만 그렇지 않습니다. 모양에 관한 정보는 아주 작은 보정항 속에 있고, 이 정리는 값을 오차 없이 안다고 가정합니다.
:::

:::counterexample[진폭의 크기만 재면 정해지지 않는다]
$|A|$만 안다면 결론이 거짓입니다. 물체를 $b \ne 0$만큼 옮기면 진폭에는 절댓값이 $1$인 $e^{ik\langle b, d - \hat{x} \rangle}$이 곱해질 뿐입니다. 그러므로 모든 방향과 모든 파수에서 $|A_1| = |A_2|$인 서로 다른 두 물체가 있습니다. 위치는 위상에 적혀 있습니다.
:::

:::counterexample[안쪽의 빈 곳은 보이지 않는다]
바깥이 연결이라는 가정을 빼면 결론이 거짓입니다. $B(0, 2)$와, 그 안을 파낸 껍질 $\{x : 1 < \lVert x \rVert < 2\}$를 견줍시다. 둘 다 $r > 2$에서의 산란 문제는 같으므로, 바깥에서 재는 진폭이 같습니다. 소리가 닿지 않는 빈 곳은 메아리로 알 수 없습니다.
:::

## 확인 질문

:::check[증명에서 벽이 부드럽다는 것을 어디에 쓰나요?]
$D_*$의 경계에서 전체 파동이 $0$이라는 데에 씁니다. $D_*$의 경계는 두 벽의 조각이 만나는 곳에서 매끄럽지 않을 수 있지만, 값이 $0$인 연속함수이면 $\mathbf{H}^1_0(D_*)$에 든다는 판정에는 경계의 매끄러움이 필요 없습니다. 단단한 벽에서는 법선 방향의 미분이 나와서 이 논증을 그대로 쓸 수 없습니다.
:::

:::check[한 파수에서 한 방향의 진폭만으로 언제나 물체가 정해지나요?]
이 항목은 $kR < \pi$일 때만 그렇다고 말합니다. 양의 파수에서 아무 가정 없이 그런지는, 견준 문헌이 풀리지 않은 문제라고 적고 있습니다. 이 사이트는 어느 쪽도 주장하지 않습니다.
:::
