---
title: 자유군의 원소를 유한군에서 가려내기
title_en: Residual Finiteness of Free Groups
aliases: [자유군은 잔류유한, 잔류유한군, residually finite group, free groups are residually finite]
kind: theorem
field: group-theory
msc: ["20E05", "20E26"]
level: undergrad
summary: 자유군의 항등원이 아닌 원소 g의 길이가 n이면, 원소가 n + 1개인 집합의 대칭군으로 가는 준동형 가운데 g를 항등원이 아닌 것으로 보내는 것이 있다. 따라서 g를 품지 않는 지표가 유한한 정규부분군이 있고, 지표가 유한한 부분군 전체의 교집합은 항등원뿐이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, image-and-preimage, finite-set, number-of-elements-is-unique, disjoint-union-count, image-of-finite-set, finite-preimages-lemma, divisibility, factorial, real-number-arithmetic, group, subgroup, power-in-a-group, number-groups, order-divides-group-order, group-homomorphism, homomorphism-kernel-and-image, first-isomorphism-theorem, normal-subgroup, quotient-group, symmetric-group, order-of-symmetric-group, group-action, orbit-of-an-action, stabilizer-and-fixed-points, orbit-stabilizer-theorem, left-coset, lagrange-theorem, commutator-subgroup, word-and-reduced-word, free-group, universal-property-of-free-groups, free-basis-of-a-group]
proof: full
sources:
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "Lemma 8.10 과 그 증명, p. 22; Theorem 8.11 과 그 증명, p. 23–24; Remark 8.12, p. 24"
    checked: original
    note: "Theorem 8.11 은 유한생성 부분군 H 와 H 에 속하지 않는 g 에 대해, H 를 자유 인자로 갖고 g 를 품지 않는 지표가 유한한 부분군 L 이 있다는 것이다. 진술의 셋째 항목은 'g ∉ H' 로 인쇄되어 있고, 증명의 끝에서 얻는 것은 g ∉ L 이다. H 가 자명한 부분군일 때 (2)의 (i)의 부분군을 준다. 증명도 같은 길이다. 출처는 g 의 글자를 차례로 적은 선분을 만들고, Lemma 8.10 으로 꼭짓점을 더하지 않고 변만 더해 모든 꼭짓점에서 글자마다 들어오고 나가는 변이 하나씩 있게 한다. 이 항목은 그 그래프를 점 1, …, n + 1 의 치환으로 적었다. Remark 8.12 는 랭크가 유한한 자유군의 유한생성 부분군이 그것을 포함하는 지표가 유한한 부분군들의 교집합이라는 것을 적는다. H 가 자명한 부분군이면 (3)의 첫 등식이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유군 $F(S)$, 길이 $\operatorname{len}$, 항등원 $\varepsilon$은 [[free-group|자유군]]의 것이고, 자유군인 군은 [[free-basis-of-a-group|자유 기저]]의 것이다. 대칭군 $S_n$과 항등함수 $i_X$는 [[symmetric-group|대칭군]], 지표는 [[lagrange-theorem|라그랑주 정리]], 계승은 [[factorial|계승]]의 것이다. $S$는 집합이고 유한집합이 아니어도 된다.

$g \in F(S)$이고 $g \ne \varepsilon$이며 $n = \operatorname{len}(g)$라 하자. $n \ge 1$이다.

1. (대칭군으로 가려내기) $f(g)(1) = n + 1$인 준동형 $f : F(S) \to S_{n+1}$이 있다. 특히 $f(g)$는 $S_{n+1}$의 항등원이 아니다.
2. (지표가 유한한 부분군)
   - (i) $g \notin H$이고 지표가 $n + 1$인 $F(S)$의 부분군 $H$가 있다.
   - (ii) $g \notin N$이고 지표가 유한한 $F(S)$의 정규부분군 $N$이 있다. $N$의 지표가 $(n + 1)!$의 약수가 되게 할 수 있다.
3. (교집합) $F(S)$의 지표가 유한한 부분군 모두에 속하는 원소는 $\varepsilon$뿐이다. 지표가 유한한 정규부분군 모두에 속하는 원소도 $\varepsilon$뿐이다.
4. (두 원소 가려내기) $G$가 자유군이고 $a, b \in G$, $a \ne b$이면, $f(a) \ne f(b)$인 유한군 $Q$와 준동형 $f : G \to Q$가 있다.

항등원 $e$가 아닌 모든 $g \in G$에 대하여 $g$를 항등원이 아닌 원소로 보내는, $G$에서 유한군으로의 준동형이 있는 군 $G$를 **잔류유한군**(residually finite group)이라 한다. (4)에서 $b = e$로 두면 자유군은 잔류유한군이다.
:::

:::english
Free groups $F(S)$, length and the identity $\varepsilon$ are as in the entry on free groups, and the symmetric group $S_n$, index and factorials are as in the corresponding entries. The set $S$ need not be finite.

Let $g \in F(S)$, $g \ne \varepsilon$ and $n = \operatorname{len}(g)$, so that $n \ge 1$.

(1) There is a homomorphism $f : F(S) \to S_{n+1}$ with $f(g)(1) = n + 1$. In particular $f(g)$ is not the identity of $S_{n+1}$.

(2) (i) There is a subgroup $H$ of index $n + 1$ in $F(S)$ with $g \notin H$. (ii) There is a normal subgroup $N$ of finite index in $F(S)$ with $g \notin N$, and $N$ can be taken so that its index divides $(n + 1)!$.

(3) The only element lying in every subgroup of finite index in $F(S)$ is $\varepsilon$. The only element lying in every normal subgroup of finite index is $\varepsilon$.

(4) If $G$ is a free group and $a, b \in G$ with $a \ne b$, then there are a finite group $Q$ and a homomorphism $f : G \to Q$ with $f(a) \ne f(b)$.

A group $G$ is called residually finite if for every $g \in G$ other than the identity there is a homomorphism from $G$ to a finite group sending $g$ to an element other than the identity. Taking $b = e$ in (4) shows that free groups are residually finite.
:::

## 직관

낱말 $g$를 오른쪽 글자부터 읽으면서 점 $1, 2, \dots, n + 1$을 차례로 지나가게 하고 싶습니다. $j$번째로 읽는 글자가 $s$이면 $s$가 $j$를 $j + 1$로 옮기라고 요구하고, $s^{-1}$이면 $s$가 $j + 1$을 $j$로 옮기라고 요구합니다.

글자 하나에 여러 요구가 걸릴 수 있으므로 서로 부딪치지 않는지 보아야 합니다. 부딪치는 것은 이웃한 두 글자가 같은 점에서 만날 때뿐이고, 그것도 두 글자가 서로 역글자일 때뿐입니다. $g$가 줄인 낱말이므로 그런 일이 없습니다. 여기가 줄인 낱말이라는 것이 쓰이는 곳입니다.

요구만으로는 $s$가 어떤 점을 어디로 옮기는지 다 정해지지 않습니다. 남은 점의 개수와 남은 자리의 개수가 같으므로 아무렇게나 짝을 지어 치환으로 채우면 됩니다. 자유군에서는 글자의 값을 마음대로 정해도 준동형이 하나 나오므로 이것으로 끝납니다.

## 증명

:::idea
$g$의 글자마다 점 $\{1, \dots, n + 1\}$의 일부를 옮기는 규칙을 적고, 그 규칙이 단사인 것을 줄인 낱말이라는 조건으로 확인한 뒤 치환으로 늘린다.
:::

:::hint
$g = \langle a_n, \dots, a_1 \rangle$로 번호를 거꾸로 매긴다. $a_j$가 $j$를 $j + 1$로 옮기게 한다.
:::

:::hint
(2)의 (ii)에는 $f$의 핵을 쓴다.
:::

:::proof
$X = \{1, \dots, n + 1\}$이라 하고, "보편 성질의 ($n$)"은 [[universal-property-of-free-groups|자유군의 보편 성질]]의 번호로 쓴다.

**늘리기.** $E \subseteq X$이고 $j : E \to X$가 단사이면, 모든 $p \in E$에서 $\tau(p) = j(p)$인 $\tau \in S_X$가 있다. $E$와 $j(E)$는 원소의 개수가 같으므로([[image-of-finite-set|유한집합의 상]]의 (2)) [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $X - E$와 $X - j(E)$도 원소의 개수가 같고, 전단사 $k : X - E \to X - j(E)$가 있다. $E$에서는 $j$, $X - E$에서는 $k$인 함수가 $\tau$이다.

**(1)** $g = \langle a_n, \dots, a_1 \rangle$이고 $a_j = (s_j, \delta_j)$라 하자. 곧 $a_j$는 $g$의 $n + 1 - j$번째 글자이다. $g$가 줄인 낱말이므로
$$
\begin{gathered}
a_{j+1} \ne \operatorname{inv}(a_j) \\
(1 \le j \le n - 1)
\end{gathered}
\qquad (\ast)
$$
이다. $s \in S$에 대하여 $X \times X$의 부분집합 $R_s$를
$$
\begin{aligned}
R_s = {}&\{(j, j + 1) : a_j = (s, 1)\} \\
&\cup \{(j + 1, j) : a_j = (s, -1)\}
\end{aligned}
$$
로 정한다($1 \le j \le n$).

*$R_s$의 서로 다른 두 원소는 첫째 성분이 다르고 둘째 성분도 다르다.* 첫째 성분이 $p$인 원소는 $a_p = (s, 1)$일 때의 $(p, p + 1)$과 $a_{p-1} = (s, -1)$일 때의 $(p, p - 1)$뿐이다. 둘 다 있으면 $a_p = \operatorname{inv}(a_{p-1})$이 되어 $(\ast)$에 어긋난다. 둘째 성분이 $p$인 원소는 $a_{p-1} = (s, 1)$일 때의 $(p - 1, p)$와 $a_p = (s, -1)$일 때의 $(p + 1, p)$뿐이다. 둘 다 있으면 역시 $a_p = \operatorname{inv}(a_{p-1})$이 되어 $(\ast)$에 어긋난다.

따라서 $R_s$는 $X$의 부분집합에서 $X$로의 단사이고, 늘리기에 의해 $R_s$를 포함하는 치환 $\tau \in S_X$가 있다. $g$에 나오는 $S$의 원소 전체의 집합 $S_0$은 유한집합이므로([[word-and-reduced-word|낱말과 줄인 낱말]]의 (9)의 (i)) [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해, 모든 $s \in S_0$에서 $R_s \subseteq \tau(s)$인 함수 $\tau : S_0 \to S_X$가 있다. $s \in S - S_0$에서는 $\tau(s) = i_X$로 정해 $\tau$를 $S$ 위의 함수로 넓히고, $f = \widehat{\tau} : F(S) \to S_{n+1}$이라 하자.

$1 \le j \le n$이면 $f(\langle a_j \rangle)(j) = j + 1$이다. $\delta_j = 1$이면 $(j, j + 1) \in R_{s_j}$이므로 $\tau(s_j)(j) = j + 1$이다. $\delta_j = -1$이면 $(j + 1, j) \in R_{s_j}$이므로 $\tau(s_j)(j + 1) = j$이고 $\tau(s_j)^{-1}(j) = j + 1$이다. $S_{n+1}$의 곱은 오른쪽 것을 먼저 적용하는 합성이므로, $0 \le j \le n$인 $j$에 대한 귀납법으로 $g_j = \langle a_j, \dots, a_1 \rangle$($g_0 = \varepsilon$)에서
$$
f(g_j)(1) = j + 1
\qquad (\dagger)
$$
이다. $j = n$이면 $f(g)(1) = n + 1$이다. $n \ge 1$이므로 $n + 1 \ne 1$이고 $f(g)$는 항등원이 아니다.

**(2)** (i) (1)의 $f$로 $F(S)$는 $X$에 $h \cdot p = f(h)(p)$로 작용한다([[group-action|군의 작용]]의 (3)). $H = \{h \in F(S) : f(h)(1) = 1\}$은 $1$의 안정자이므로 부분군이고 $g \notin H$이다. $(\dagger)$에 의해 $1$의 궤도는 $X$ 전체이므로 [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (2)에 의해 $[F(S) : H] = n + 1$이다.

(ii) $N = \operatorname{Ker} f$는 정규부분군이고 $f(g) \ne i_X$이므로 $g \notin N$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)에 의해 $F(S)/N$은 $S_{n+1}$의 부분군 $f(F(S))$와 동형이다. 따라서 $N$의 지표는 유한하고, 라그랑주 정리의 (1)과 $|S_{n+1}| = (n + 1)!$에 의해 $(n + 1)!$을 나눈다.

**(3)** $\varepsilon$은 모든 부분군에 속한다. $g \ne \varepsilon$이면 (2)의 (i)의 $H$와 (ii)의 $N$이 $g$를 원소로 갖지 않는다.

**(4)** $B$가 $G$의 자유 기저이면 $\lambda_B : F(B) \to G$는 동형사상이다. $h = \lambda_B^{-1}(ab^{-1})$이라 하면 $ab^{-1} \ne e$이므로 $h \ne \varepsilon$이다. (1)에 의해 $f_0(h)$가 항등원이 아닌 준동형 $f_0 : F(B) \to S_{m+1}$, $m = \operatorname{len}(h)$가 있다. $f = f_0 \circ \lambda_B^{-1}$이면 $f(a)f(b)^{-1} = f_0(h)$가 항등원이 아니므로 $f(a) \ne f(b)$이다. $S_{m+1}$은 유한군이다.
:::

## 예시와 반례

:::example[$x^{-1}y^{-1}xy$를 $S_5$에서 가려내기]
$x \ne y$이고 $g = x^{-1}y^{-1}xy$이면 $n = 4$이고, 오른쪽부터 읽은 글자는 $y$, $x$, $y^{-1}$, $x^{-1}$입니다. 요구를 적으면 다음과 같습니다.

- $y$: $1$을 $2$로, $4$를 $3$으로 옮긴다.
- $x$: $2$를 $3$으로, $5$를 $4$로 옮긴다.

$y$는 $1$과 $2$를 맞바꾸고 $3$과 $4$를 맞바꾸고 $5$를 고정하는 치환으로, $x$는 $2$와 $3$을 맞바꾸고 $4$와 $5$를 맞바꾸고 $1$을 고정하는 치환으로 채울 수 있습니다. 그러면 $1$은 차례로 $2$, $3$, $4$, $5$로 옮겨 갑니다.
:::

:::example[글자 하나]
$g = x$이면 $n = 1$이고 요구는 $1$을 $2$로 옮기는 것 하나입니다. $x$를 $1$과 $2$를 맞바꾸는 치환으로 보내면 됩니다. $g = x^n$이면 요구는 $1$을 $2$로, $2$를 $3$으로, …, $n$을 $n + 1$로 옮기는 것이고, 치환으로 채우는 방법은 $n + 1$을 $1$로 보내는 것 하나뿐입니다.
:::

:::counterexample[원소가 $m$개인 유한군과 원소 $x^m$]
$x \in S$이고 $Q$가 원소가 $m$개인 유한군이면, 어떤 준동형 $f : F(S) \to Q$에서도 $f(x^m) = f(x)^m$은 $Q$의 항등원입니다([[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)). 그래서 $x^m$은 $Q$로는 가려낼 수 없습니다. $S$가 공집합이 아니면, (1)의 대칭군을 $g$와 무관하게 하나로 정해 둘 수는 없습니다.
:::

:::counterexample[$(\mathbb{R}, +)$는 유한군에서 가려낼 수 없다]
$f : (\mathbb{R}, +) \to Q$가 원소가 $m$개인 유한군으로의 준동형이고 $r \in \mathbb{R}$이면 $r = m \cdot \frac{r}{m}$이므로 $f(r) = f\bigl(\frac{r}{m}\bigr)^m$은 항등원입니다. 유한군으로 가는 준동형은 모두 자명하고, $(\mathbb{R}, +)$는 잔류유한군이 아닙니다.
:::

## 확인 질문

:::check[줄인 낱말이 아닌 $\langle (x, 1), (x, -1) \rangle$로 같은 구성을 하면 어디에서 막히는가?]
오른쪽부터 읽으면 $x^{-1}$, $x$입니다. 첫 글자는 $x$가 $2$를 $1$로 옮기라고 하고, 둘째 글자는 $x$가 $2$를 $3$으로 옮기라고 합니다. $2$를 두 곳으로 보낼 수 없으므로 $R_x$가 함수가 아닙니다. 이 낱말이 나타내는 원소는 $\varepsilon$이므로 막히는 것이 당연합니다.
:::

:::check[$g$가 $F(S)$의 교환자 부분군의 원소이면 $f(g) \ne i_X$인 $f$의 상이 아벨군일 수 있는가?]
없습니다. 상이 아벨군이면 $f$는 교환자 부분군의 원소를 모두 항등원으로 보냅니다([[commutator-subgroup|교환자 부분군]]의 (5)와 (4)). 위의 $x^{-1}y^{-1}xy$를 가려내는 데 순환군으로 가는 준동형은 쓸모가 없고, 아벨군이 아닌 유한군이 필요합니다.
:::

:::check[(1)에서 $S$가 무한집합이면 $S$의 원소마다 치환을 골라야 하지 않는가?]
$g$에 나오는 원소는 $n$개 이하이므로 치환을 찾는 것은 유한 번입니다. 나머지 원소는 모두 항등치환으로 보낸다고 규칙 하나로 정합니다.
:::
