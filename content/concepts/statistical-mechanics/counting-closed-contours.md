---
title: 닫힌 윤곽의 개수
title_en: Counting Closed Contours
aliases: [윤곽의 개수, 페이얼스 윤곽 세기, number of closed contours, contour counting, self-avoiding polygons around a face]
kind: lemma
field: statistical-mechanics
msc: ["82B20", "05A16"]
level: undergrad
summary: 격자의 상자에서 면 하나를 둘러싸는 길이 ℓ 의 닫힌 윤곽은 ℓ 이 4 이상인 짝수일 때만 있고, 그 개수는 상자의 크기와 무관하게 (ℓ/2 − 1)·3^(ℓ−2) 이하이다.
requires: [even-edge-sets-in-a-box, cycle-in-a-graph, walk-and-path-in-a-graph, power-of-a-real-number]
proof: full
sources:
  - ref: bonati-peierls-argument
    loc: "2절, 식 (13) 뒤의 두 문단과 식 (14), p.7"
    checked: original
    note: "출처는 점이 N 개인 격자의 길이 L 인 닫힌 윤곽 전체의 개수를 2N·3^L/(9L) 이하로 어림한다. 첫 변을 고르고 양 끝에서 세 갈래씩 늘린 다음, 같은 윤곽을 어느 변에서나 시작할 수 있으므로 L 로 나눈다. 여기서는 면 하나를 둘러싸는 것만 세므로, 첫 변을 그 면의 바로 위에 있는 가로 변으로 정하고 한쪽으로만 늘린다. 세 갈래씩 늘리고 마지막 변은 정해진다는 발상은 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
상자 격자 그래프 $G_{a,b}$, 면의 집합 $F$, 가로 변 $\mathrm{h}_{i,j}$, 닫힌 윤곽과 그 길이, 닫힌 윤곽 $\gamma$가 둘러싸는 면의 집합 $A_\gamma$는 [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 것이다. $a$, $b$는 자연수, $f \in F$이고 $\ell$은 $0$ 이상인 정수이다. $f \in A_\gamma$이고 길이가 $\ell$인 닫힌 윤곽 $\gamma$ 전체의 집합을 $\mathcal{K}_\ell(f)$라 한다. 다음이 성립한다.

1. $\ell$이 홀수이거나 $\ell < 4$이면 $\mathcal{K}_\ell(f) = \emptyset$이다.
2. $\ell$이 $4$ 이상인 짝수이면
   $$
   |\mathcal{K}_\ell(f)| \le \Bigl(\frac{\ell}{2} - 1\Bigr)3^{\ell-2}
   $$
   이다. 특히 $|\mathcal{K}_\ell(f)| \le \frac{\ell}{2}\,3^{\ell-2}$이다.
3. (바로 위의 변) $f = (i, j)$이고 $\gamma \in \mathcal{K}_\ell(f)$이면, $\mathrm{h}_{i,k} \in \gamma$이고 $j \le k \le j + \frac{\ell}{2} - 2$인 정수 $k$가 있다.
:::

:::english
The box grid graph $G_{a,b}$, the set $F$ of faces, the horizontal edges $\mathrm{h}_{i,j}$, closed contours and their lengths, and the set $A_\gamma$ of faces enclosed by a closed contour $\gamma$ are as defined earlier. Let $a$, $b$ be natural numbers, $f \in F$, and let $\ell$ be an integer at least $0$. Let $\mathcal{K}_\ell(f)$ be the set of all closed contours $\gamma$ of length $\ell$ with $f \in A_\gamma$. The following hold.

1. If $\ell$ is odd or $\ell < 4$, then $\mathcal{K}_\ell(f) = \emptyset$.
2. If $\ell$ is an even number at least $4$, then
   $$
   |\mathcal{K}_\ell(f)| \le \Bigl(\frac{\ell}{2} - 1\Bigr)3^{\ell-2}.
   $$
   In particular $|\mathcal{K}_\ell(f)| \le \frac{\ell}{2}\,3^{\ell-2}$.
3. (An edge directly above) If $f = (i, j)$ and $\gamma \in \mathcal{K}_\ell(f)$, then there is an integer $k$ with $\mathrm{h}_{i,k} \in \gamma$ and $j \le k \le j + \frac{\ell}{2} - 2$.
:::

## 직관

면 하나를 둘러싸는 긴 윤곽은 많지만, 길이를 정하면 유한하고 그 수는 길이가 $2$ 늘 때마다 대략 $9$배까지만 늡니다. 중요한 것은 이 어림에 상자의 크기가 들어가지 않는다는 점입니다. 상자를 아무리 키워도 정해진 면을 정해진 길이로 둘러싸는 방법은 늘 이 수 이하입니다.

세는 방법은 윤곽을 따라 걷는 것입니다. 갈림길에서 되돌아가지만 않으면 갈 곳은 많아야 세 군데입니다. 걸음을 어디에서 시작할지 정하면 되는데, 면에서 똑바로 위로 올라가면 윤곽을 반드시 만납니다. 윤곽이 짧으면 너무 높은 곳에서 만날 수 없으므로 출발점의 후보도 몇 개뿐입니다.

이 어림은 실제 개수보다 큽니다. 걷다가 자기 자신과 만나거나 출발점으로 돌아오지 못하는 걸음도 세기 때문입니다.

## 증명

:::idea
윤곽을 면의 바로 위에 있는 가로 변에서 시작하는 걸음으로 적고, 걸음의 갈래를 센다.
:::

:::hint
윤곽은 면의 위에서도 아래에서도 가로 변을 갖는다. 두 변의 높이의 차가 $h$이면 윤곽의 길이는 $2h + 2$ 이상이다.
:::

:::proof
**(1)** 닫힌 윤곽의 길이는 $4$ 이상인 짝수이다(상자의 짝수 변 집합과 면의 (4)의 (i)).

**(3)** $M = \gamma = D(A_\gamma)$에 상자의 짝수 변 집합과 면의 (2)를 쓰면, $\mathrm{h}_{i,k} \in \gamma$인 $k$ 가운데 $k \ge j$인 것과 $k \le j - 1$인 것이 모두 홀수 개이다. 따라서 $\mathrm{h}_{i,k}$, $\mathrm{h}_{i,k'} \in \gamma$이고 $k' \le j - 1 < j \le k$인 $k$, $k'$이 있다. $k' < r \le k$인 정수 $r$마다, $\gamma$를 이루는 사이클은 둘째 성분이 $k$인 꼭짓점과 $k'$인 꼭짓점을 모두 지난다. 시작점을 앞의 꼭짓점으로 옮긴 사이클([[cycle-in-a-graph|그래프의 사이클]]의 (3))은 뒤의 꼭짓점까지 가는 부분과 거기에서 돌아오는 부분으로 나뉘고, 이웃한 꼭짓점의 둘째 성분은 많아야 $1$만큼 다르므로 두 부분은 각각 둘째 성분이 $r - 1$과 $r$인 꼭짓점을 잇는 세로 변을 지난다. 사이클이 지나는 변은 모두 다르므로 $\gamma$에는 이런 세로 변이 $2$개 이상 있다. $r$이 다르면 세로 변도 다르다. 따라서 $\gamma$는 세로 변을 $2(k - k')$개 이상, 가로 변을 $\mathrm{h}_{i,k}$와 $\mathrm{h}_{i,k'}$의 $2$개 이상 갖고
$$
2(k - k') + 2 \le \ell
$$
이다. $k' \le j - 1$이므로 $k \le k' + \frac{\ell}{2} - 1 \le j + \frac{\ell}{2} - 2$이다.

**(2)** $f = (i, j)$라 하자. $\gamma \in \mathcal{K}_\ell(f)$마다 (3)의 $k$ 가운데 가장 작은 것을 $k(\gamma)$라 하면, $k(\gamma)$는 많아야 $\frac{\ell}{2} - 1$개의 값을 갖는다. 그래프의 사이클의 (3)에 의해 $\gamma$의 변을 지나는 길이 $\ell$인 사이클로서 마지막 변이 $\mathrm{h}_{i,k(\gamma)}$인 것이 있다. 이 사이클이나 이것을 거꾸로 간 사이클에서 시작점을 알맞게 옮기면
$$
\begin{aligned}
w(0) &= (i - 1, k(\gamma)), \\
w(1) &= (i, k(\gamma))
\end{aligned}
$$
인 사이클 $w$를 얻는다. $\gamma$의 두 변이 붙은 꼭짓점을 따라가므로 이런 $w$는 하나뿐이다. $w$를 알면 $\gamma$를 알므로, $k(\gamma) = k$인 $\gamma$의 개수는 $w(0)$과 $w(1)$이 위와 같은 길이 $\ell$인 사이클 $w$의 개수 이하이다.

$1 \le m \le \ell - 2$이면 $w(m + 1)$은 $w(m)$의 이웃이고 $w(m - 1)$과 다르다($w$의 $\{0, \dots, \ell - 1\}$로의 제한이 단사이다). $w(m)$의 이웃은 많아야 $4$개이므로 $w(m + 1)$의 후보는 많아야 $3$개이다. $w(2), \dots, w(\ell - 1)$의 $\ell - 2$개를 차례로 정하면 $w(\ell) = w(0)$까지 모두 정해지므로 이런 $w$는 많아야 $3^{\ell-2}$개이다. $k$의 값에 대하여 더하면 (2)를 얻는다.
:::

## 예시와 반례

:::example[짧은 윤곽]
상자가 넉넉히 크고 $f$가 상자의 가장자리에서 멀다고 합시다. 길이 $4$인 윤곽은 면 하나의 둘레뿐이므로 $|\mathcal{K}_4(f)| = 1$입니다. 길이 $6$인 윤곽은 이웃한 두 면의 둘레이고, $f$를 둘러싸는 것은 $f$의 이웃마다 하나씩 네 개입니다. (2)의 어림은 각각 $9$와 $162$입니다.
:::

:::example[모두 센 결과]
$f$가 가장자리에서 멀 때 컴퓨터로 모두 세면 다음과 같습니다.

| $\ell$ | $4$ | $6$ | $8$ | $10$ |
|---|---|---|---|---|
| $\lvert\mathcal{K}_\ell(f)\rvert$ | $1$ | $4$ | $22$ | $124$ |
| (2)의 어림 | $9$ | $162$ | $2187$ | $26244$ |

어림은 넉넉하지만 $\sum_\ell |\mathcal{K}_\ell(f)|t^\ell$ 같은 급수가 $0 \le t < \frac{1}{3}$에서 수렴한다는 것을 보이기에는 충분합니다.
:::

:::counterexample[작은 상자에서는 윤곽이 없을 수 있다]
$a = b = 1$이면 닫힌 윤곽은 하나뿐인 면의 둘레 하나입니다. 따라서 $\ell = 6$이면 $\mathcal{K}_6(f) = \emptyset$입니다. (2)는 위로부터의 어림일 뿐이고, $4$ 이상인 짝수 $\ell$마다 윤곽이 있다는 말이 아닙니다.
:::

## 확인 질문

:::check[면 하나를 둘러싸는 길이 8 인 윤곽 스물두 개는 어떤 모양인가?]
세 면을 한 줄로 이은 것, 세 면을 ㄱ자로 이은 것, 네 면을 정사각형으로 모은 것입니다. 한 줄은 가로와 세로 두 방향이고 $f$가 세 자리 가운데 어디에 있는지에 따라 $6$개, ㄱ자는 방향이 네 가지이고 자리가 셋이므로 $12$개, 정사각형은 자리가 넷이므로 $4$개입니다. 합은 $22$입니다.
:::

:::check[f 를 둘러싸는 대신 f 의 변을 하나라도 지나는 길이 ℓ 의 윤곽을 세면 어떻게 되는가?]
출발하는 변이 $f$의 네 변 가운데 하나이므로 같은 걸음 세기로 $4 \cdot 3^{\ell-2}$ 이하입니다. 높이를 정하는 단계가 필요하지 않아 $\frac{\ell}{2} - 1$ 대신 $4$가 들어갑니다.
:::
