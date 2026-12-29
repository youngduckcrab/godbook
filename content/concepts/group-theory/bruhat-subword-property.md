---
title: 브루하트 순서와 부분낱말
title_en: The Subword Property of the Bruhat Order
aliases: [부분낱말 성질, 부분낱말로 쓴 브루하트 순서, 브루하트 구간, subword property, subexpression criterion, subword criterion for the Bruhat order]
kind: theorem
field: group-theory
msc: ["20F55", "06A07"]
level: undergrad
summary: "브루하트 순서에서 y가 w보다 작거나 같은 것은 w의 가장 짧은 낱말에서 글자를 몇 개 지워 y를 얻을 수 있다는 것과 같고, 어느 가장 짧은 낱말을 골라도 된다. 따라서 w 아래의 원소는 유한개이다. 반사를 곱해 길이가 늘기만 하면 몇이 늘든 커진다는 것도 나온다."
requires: [set, mathematical-induction, partial-order, coxeter-system, length-and-positive-roots, reflections-and-strong-exchange, exchange-and-deletion-conditions, matsumoto-theorem, symmetric-group-as-a-coxeter-group, number-of-functions, finite-set, bruhat-order, bruhat-lifting-property]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "2 Partial order on W, Proposition 2.4, p.21; 9 Lemma 9.8 의 증명, p.41"
    checked: original
    note: "(1)이 출처의 정리이고, 증명도 출처처럼 한쪽은 강한 교환을 되풀이하고 다른 쪽은 낱말의 길이에 대한 귀납으로 보인다. 출처가 귀납에서 Lemma 2.3 을 쓰는 자리에 이 항목은 올림 성질의 (4)를 쓴다. 9.8 의 증명은 길이가 더해지는 곱의 앞 인수가 곱보다 작거나 같다는 것과, 한 원소보다 작거나 같은 원소가 유한 개라는 것을 쓴다. (5)와 (4)의 결론에 있는 것이다."
  - ref: geck-malle-reflection-groups
    loc: "2.2절 Theorem 뒤의 (2)와 그 다음 문단, p.11"
    checked: original
    note: "출처는 (1)의 (ii)를 순서의 정의로 삼고, 가장 짧은 표현을 고르는 것과 상관없다는 것을 마쓰모토 정리에서 끌어낸다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.3 Reduced Words and Weak Order, 절의 끝에서 둘째 문단 p.22"
    checked: original
    note: "출처는 부분낱말로 브루하트 순서를 정한다. (1)의 (ii)에 해당하고, 오르는 길로 정한 순서와 견주지는 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 증명의 단계와 예의 수(길이의 분포, 위수, 번갈은 합)를 다시 셈했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 낱말과 그 곱, 길이 $\operatorname{len}$, 가장 짧은 낱말은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 부분낱말은 [[exchange-and-deletion-conditions|교환 조건과 삭제 조건]], 반사와 그 집합 $T$는 [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]], 순서 $\sqsubseteq$는 [[bruhat-order|브루하트 순서]], 글자의 집합 $\operatorname{J}(w)$는 [[matsumoto-theorem|마쓰모토 정리]]의 (4)의 것이다. $(W; s_1, \dots, s_n)$은 콕세터 계이고 $y, w \in W$이다.

다음이 성립한다.

1. (**부분낱말 판정**) $i_1 \cdots i_k$가 $w$의 가장 짧은 낱말이라 하자. 다음 세 조건은 서로 동치이다.
   - (i) $y \sqsubseteq w$이다.
   - (ii) $i_1 \cdots i_k$의 부분낱말 가운데 곱이 $y$인 것이 있다.
   - (iii) $i_1 \cdots i_k$의 부분낱말 가운데 $y$의 가장 짧은 낱말이 있다.

   (i)은 낱말과 상관없으므로, (ii)와 (iii)이 성립하는지도 $w$의 어느 가장 짧은 낱말을 골라도 같다.
2. (가장 짧지 않은 낱말) $j_1 \cdots j_q$가 곱이 $w$인 낱말이면, 가장 짧은 낱말이 아니더라도, $y \sqsubseteq w$일 때 그 부분낱말 가운데 $y$의 가장 짧은 낱말이 있다.
3. (**반사를 곱하기**) $t \in T$라 하자. $y \sqsubseteq yt$인 것은 정확히 $\operatorname{len}(yt) > \operatorname{len}(y)$일 때이고, $y \sqsubseteq ty$인 것은 정확히 $\operatorname{len}(ty) > \operatorname{len}(y)$일 때이다. 늘어난 길이가 $1$이 아니어도 된다.
4. (아래의 원소는 유한개) $\{y \in W : y \sqsubseteq w\}$는 유한집합이고 원소의 개수는 $2^{\operatorname{len}(w)}$ 이하이다. $y \sqsubseteq w$이면 $\operatorname{J}(y) \subseteq \operatorname{J}(w)$이다.
5. (길이가 더해지는 곱) $w' \in W$이고 $\operatorname{len}(ww') = \operatorname{len}(w) + \operatorname{len}(w')$이라 하자. $y \sqsubseteq w$이고 $y' \sqsubseteq w'$이면 $yy' \sqsubseteq ww'$이다. 특히 $w \sqsubseteq ww'$이고 $w' \sqsubseteq ww'$이다.
:::

:::english
Let $(W;s_1,\dots,s_n)$ be a Coxeter system with set of reflections $T$, length function $\operatorname{len}$ and Bruhat order $\sqsubseteq$, let $\operatorname J(w)$ be the set of letters occurring in the reduced words of $w$, and let $y,w\in W$.

1. (**Subword property**) Let $i_1\cdots i_k$ be a reduced word of $w$. The following are equivalent: (i) $y\sqsubseteq w$; (ii) some subword of $i_1\cdots i_k$ has product $y$; (iii) some subword of $i_1\cdots i_k$ is a reduced word of $y$. Since (i) does not involve the word, whether (ii) and (iii) hold does not depend on the choice of the reduced word of $w$.
2. If $j_1\cdots j_q$ is a word with product $w$, reduced or not, and $y\sqsubseteq w$, then some subword of it is a reduced word of $y$.
3. Let $t\in T$. Then $y\sqsubseteq yt$ if and only if $\operatorname{len}(yt)>\operatorname{len}(y)$, and $y\sqsubseteq ty$ if and only if $\operatorname{len}(ty)>\operatorname{len}(y)$. The length may increase by more than $1$.
4. The set $\{y\in W:y\sqsubseteq w\}$ is finite with at most $2^{\operatorname{len}(w)}$ elements. If $y\sqsubseteq w$, then $\operatorname J(y)\subseteq\operatorname J(w)$.
5. Let $w'\in W$ with $\operatorname{len}(ww')=\operatorname{len}(w)+\operatorname{len}(w')$. If $y\sqsubseteq w$ and $y'\sqsubseteq w'$, then $yy'\sqsubseteq ww'$. In particular $w\sqsubseteq ww'$ and $w'\sqsubseteq ww'$.
:::

## 직관

브루하트 순서의 정의에는 반사가 나옵니다. 반사는 생성원보다 훨씬 많을 수 있고 무한히 많을 수도 있어서, 정의만으로 두 원소를 견주기는 번거롭습니다. 이 정리는 순서를 글자 지우기로 바꿉니다. $w$를 가장 짧게 적은 낱말 하나를 종이에 써 놓고, 글자 몇 개에 줄을 그어 $y$가 나오는지 보면 됩니다.

놀라운 점은 낱말을 고르는 것과 상관없다는 것입니다. $w$를 가장 짧게 적는 방법은 여럿이고, 어떤 낱말에서는 $y$가 바로 눈에 띄고 다른 낱말에서는 그렇지 않습니다. 그래도 한 낱말에서 나오면 모든 가장 짧은 낱말에서 나옵니다.

## 증명

:::idea
큰 원소에서 한 칸씩 내려올 때마다 강한 교환이 글자를 하나 지웁니다. 거꾸로 글자를 지운 낱말의 곱이 아래에 있다는 것은 첫 글자를 떼고 귀납법을 쓰는데, 첫 글자를 다시 붙이는 데에 올림 성질이 필요합니다.
:::

:::hint
(i)에서 (iii): 오르는 길을 위에서부터 내려오며 $y_j$가 길이가 $\operatorname{len}(y_j)$인 부분낱말의 곱임을 보입니다.
:::

:::hint
(ii)에서 (i): $w = s_{i_1}w'$이라 하고, 부분낱말이 첫 글자를 쓰는지에 따라 나눕니다.
:::

:::hint
(3)에서 $y$는 $yt$에 $t$를 곱한 것입니다. $yt$의 가장 짧은 낱말에 강한 교환을 쓰면 됩니다.
:::

:::proof
**(1)** *(i)이면 (iii).* $y = y_0 \to y_1 \to \cdots \to y_r = w$를 오르는 길이라 하자. $j = r, r - 1, \dots, 0$의 차례로, $i_1 \cdots i_k$의 부분낱말 가운데 $y_j$의 가장 짧은 낱말이 있음을 보인다. $j = r$이면 낱말 전체이다. $j < r$이고 부분낱말 $\mathbf{u}$가 $y_{j+1}$의 가장 짧은 낱말이라 하자. $t = y_j^{-1}y_{j+1}$은 반사이고 $t^2 = 1$이므로 $y_j = y_{j+1}t$이며, $\operatorname{len}(y_{j+1}t) = \operatorname{len}(y_{j+1}) - 1$이다. 강한 교환(콕세터 계의 반사와 강한 교환의 (3))에 의해 $y_j$는 $\mathbf{u}$에서 글자 하나를 지운 낱말의 곱이다. 이 낱말은 $i_1 \cdots i_k$의 부분낱말이고 길이가 $\operatorname{len}(y_{j+1}) - 1 = \operatorname{len}(y_j)$이므로 $y_j$의 가장 짧은 낱말이다. $j = 0$일 때가 (iii)이다.

*(iii)이면 (ii).* $y$의 가장 짧은 낱말의 곱은 $y$이다.

*(ii)이면 (i).* $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 0$이면 부분낱말은 길이가 $0$인 낱말뿐이므로 $y = 1 = w$이다. $k \ge 1$이고 $k - 1$일 때 성립한다고 하자. $s = s_{i_1}$, $w' = s_{i_2} \cdots s_{i_k}$라 하면 $w = sw'$이고, $i_2 \cdots i_k$는 $w'$의 가장 짧은 낱말이며(길이와 뒤집히는 양근의 (1)의 (ii)) $\operatorname{len}(sw') = k > k - 1 = \operatorname{len}(w')$이다. 따라서 $w' \sqsubseteq w$이다(브루하트 순서의 (1)의 (iii)).

곱이 $y$인 부분낱말이 첫 자리의 글자를 쓰지 않으면 그것은 $i_2 \cdots i_k$의 부분낱말이므로 귀납 가정에 의해 $y \sqsubseteq w' \sqsubseteq w$이다. 첫 자리의 글자를 쓰면 $y = sy'$이고 $y'$은 $i_2 \cdots i_k$의 어떤 부분낱말의 곱이므로 귀납 가정에 의해 $y' \sqsubseteq w'$이다. $\operatorname{len}(sw') > \operatorname{len}(w')$이므로 [[bruhat-lifting-property|브루하트 순서의 올림 성질]]의 (4)의 (ii)에 의해 $y = sy' \sqsubseteq sw' = w$이다.

**(2)** 교환 조건과 삭제 조건의 (3)에 의해 $j_1 \cdots j_q$의 부분낱말 가운데 $w$의 가장 짧은 낱말이 있다. (1)에 의해 그 부분낱말 가운데 $y$의 가장 짧은 낱말이 있고, 부분낱말의 부분낱말은 부분낱말이다.

**(3)** $w = yt$라 하자. $t^2 = 1$이므로 $y = wt$이다. $\operatorname{len}(w) > \operatorname{len}(y)$이면 $\operatorname{len}(wt) < \operatorname{len}(w)$이므로, 강한 교환에 의해 $y$는 $w$의 가장 짧은 낱말에서 글자 하나를 지운 낱말의 곱이고, (1)에 의해 $y \sqsubseteq w$이다. 거꾸로 $y \sqsubseteq w$라 하자. $t \ne 1$이므로(콕세터 계의 반사와 강한 교환의 (1)) $y \ne w$이고, 브루하트 순서의 (2)에 의해 $\operatorname{len}(y) < \operatorname{len}(w)$이다. $ty$일 때는 $w = ty$, $y = tw$로 두고 강한 교환의 왼쪽 곱을 쓰면 똑같다.

**(4)** $w$의 가장 짧은 낱말 $i_1 \cdots i_k$($k = \operatorname{len}(w)$)를 하나 고른다. 부분낱말은 $k$개의 자리마다 글자를 남길지 지울지를 정한 것이므로, 정하는 방법은 $2^k$가지이다([[number-of-functions|함수의 개수]]의 (3)). (1)에 의해 $y \sqsubseteq w$인 $y$는 모두 이런 낱말의 곱이므로 많아야 $2^k$개이다. 또 $y$의 가장 짧은 낱말 가운데 $i_1 \cdots i_k$의 부분낱말인 것이 있고, 그 글자는 모두 $\operatorname{J}(w)$에 속하므로 $\operatorname{J}(y) \subseteq \operatorname{J}(w)$이다.

**(5)** $w$와 $w'$의 가장 짧은 낱말을 하나씩 골라 이어 붙인 낱말은 곱이 $ww'$이고 길이가 $\operatorname{len}(w) + \operatorname{len}(w') = \operatorname{len}(ww')$이므로 $ww'$의 가장 짧은 낱말이다. (1)에 의해 $y$는 앞 낱말의, $y'$은 뒤 낱말의 부분낱말의 곱이고, 두 부분낱말을 이은 것은 이어 붙인 낱말의 부분낱말이며 곱이 $yy'$이다. 다시 (1)에 의해 $yy' \sqsubseteq ww'$이다. 모든 원소는 $1$보다 크거나 같으므로(브루하트 순서의 (4)) $y = w$, $y' = 1$로 두거나 $y = 1$, $y' = w'$으로 두면 뒤의 두 결론이 나온다.
:::

## 예시와 반례

:::example[아래의 원소 모두 적기]
[[symmetric-group-as-a-coxeter-group|콕세터 군으로 본 대칭군]]의 $S_4$에서 $w = s_2s_1s_3s_2$ 아래의 원소를 모두 적어 봅시다. $\operatorname{len}(w) = 4$이고 낱말 $2132$의 자리를 고르는 방법은 $16$가지입니다. 곱이 같은 것은 두 쌍뿐입니다. 글자 $2$ 하나만 남기는 방법이 둘이고, 두 $2$를 남긴 $22$의 곱은 아무것도 남기지 않은 것과 같은 $1$입니다. 그래서 아래의 원소는 $14$개이고, 길이별로 다음과 같습니다.

| 길이 | 가장 짧은 낱말 하나씩 | 개수 |
|---|---|---|
| $0$ | 빈 낱말 | $1$ |
| $1$ | $1$, $2$, $3$ | $3$ |
| $2$ | $21$, $23$, $13$, $12$, $32$ | $5$ |
| $3$ | $213$, $212$, $232$, $132$ | $4$ |
| $4$ | $2132$ | $1$ |

:::

:::example[생성원이 둘일 때 아래의 원소의 수]
$n = 2$이고 $\operatorname{len}(w) = k \ge 1$이면 $w$ 아래의 원소는 $2k$개입니다. $s_1$과 $s_2$가 번갈아 나오는 길이가 $k$인 낱말의 부분낱말의 곱에는 길이가 $k$보다 작은 원소가 모두 나오기 때문입니다. 길이가 $0$인 원소는 하나, 길이가 $1$ 이상 $k - 1$ 이하인 원소는 길이마다 둘이고, 여기에 $w$ 자신을 더하면 $1 + 2(k - 1) + 1 = 2k$입니다. $k \ge 3$이면 (4)의 한계 $2^k$보다 작습니다.
:::

:::counterexample[가장 짧지 않은 낱말의 부분낱말]
(2)의 역은 틀립니다. 낱말 $11$의 곱은 $1$이고 그 부분낱말 $1$의 곱은 $s_1$이지만, $s_1 \sqsubseteq 1$은 아닙니다. (1)에서 $w$의 낱말은 가장 짧은 것이어야 합니다.
:::

:::counterexample[길이가 더해지지 않는 곱]
(5)에서 길이의 조건을 빼면 틀립니다. $w = w' = s_1$이면 $ww' = 1$입니다. $y = s_1$, $y' = 1$은 $y \sqsubseteq w$, $y' \sqsubseteq w'$이지만 $yy' = s_1 \sqsubseteq 1$은 아닙니다.
:::

## 확인 질문

:::check[$S_4$에서 $s_1s_3 \sqsubseteq s_3s_2s_1$인가? $s_2s_1 \sqsubseteq s_1s_2s_3$인가?]
앞의 것은 맞고 뒤의 것은 틀립니다. $321$에서 $2$를 지우면 $31$이고 $s_3s_1 = s_1s_3$입니다. 뒤의 것에서 $s_2s_1$은 길이가 $2$이므로 (1)의 (iii)에 의해 $123$에서 글자 하나를 지운 $23$, $13$, $12$ 가운데 하나의 곱이어야 합니다. 그런데 $s_2s_1$은 $1$을 $3$으로 보내고, $s_2s_3$, $s_1s_3$, $s_1s_2$는 $1$을 차례로 $1$, $2$, $2$로 보냅니다.
:::

:::check[$\operatorname{J}(y) \subseteq \operatorname{J}(w)$이고 $\operatorname{len}(y) \le \operatorname{len}(w)$이면 $y \sqsubseteq w$인가?]
아닙니다. $m(1, 2) \ge 3$이면 $y = s_1s_2$와 $w = s_2s_1$은 서로 다르고 길이가 모두 $2$이며 글자의 집합도 같습니다. 길이가 같은 서로 다른 두 원소는 비교할 수 없습니다.
:::
