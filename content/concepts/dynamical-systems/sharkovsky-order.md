---
title: 샤르콥스키 순서
title_en: Sharkovsky Order
aliases: [샤르콥스키 순서, 샤르코프스키 순서, 앞선다, Sharkovsky ordering, Sarkovskii ordering, Sharkovskii ordering]
kind: definition
field: dynamical-systems
msc: ["37E15", "06A05"]
level: undergrad
summary: 자연수를 2 의 거듭제곱과 홀수의 곱으로 쓰고, 3, 5, 7, … 다음에 그 2배, 4배, … 를 차례로 놓고 마지막에 2 의 거듭제곱을 큰 것부터 놓는 순서를 정의한다. 어느 두 자연수도 비교할 수 있다는 것, 3 이 맨 앞이고 1 이 맨 뒤라는 것, 뒤따르는 수를 모두 품는 집합의 모양이 두 가지뿐이라는 것을 증명한다.
requires: [set, subset, even-and-odd, divisibility, prime-number, prime-power-divisors, well-ordering-principle]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.2절 Sarkovskii's theorem, (11.8) 과 그 앞의 문단 (p.295)"
    checked: original
    note: "출처는 수를 2^m(2n + 1)로 쓰고 같은 줄을 만들며, 앞에 놓인 수를 큰 쪽으로 보아 3 ≻ 5 로 쓴다."
  - ref: planetmath-dynamical-systems
    loc: "Sharkovskii's theorem, 37E05-SharkovskiisTheorem.tex:43–54"
    checked: original
    note: "세 조건으로 나눈 정의의 꼴이 이 출처와 같다. 이 항목의 조건 (나)는 출처의 첫째 조건 가운데 뒤의 수가 2 의 거듭제곱인 경우를 떼고, 지수를 비교하지 않는 것으로 고친 것이다. 출처의 첫째 조건은 r < s 를 요구한다. 적힌 조건을 그대로 쓰면 둘째 조건에서 2 ≻ 6 이 나오고 12 와 2 는 어느 쪽도 성립하지 않는데, 출처 53–54행의 줄에는 6 과 12 가 2 보다 앞에 있다. 출처의 부호는 3 ≻ 5 이다."
  - ref: ruette-chaos-on-the-interval
    loc: "3.3절, Definition 3.11, Remark 3.12 (p.41); 3.3.3소절, 첫 문단과 Definition 3.19 (p.46)"
    checked: original
    note: "출처는 이 순서를 'total ordering' 이라 부르고 3 을 가장 작은 쪽에 놓는다. Remark 3.12 가 문헌마다 부등호의 방향과 기호가 다르다고 적는다. (5)는 Definition 3.19 앞의 문단이 순서의 모양에서 나온다고 말하는 것이고, 출처는 증명을 적지 않는다."
  - ref: du-sharkovsky-proofs
    loc: "1절 Introduction, 순서를 적은 줄 (p.1)"
    checked: original
    note: "출처의 방향은 이 항목과 같다(3 ≺ 5)."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$2$는 [[prime-number|소수]]이므로 [[prime-power-divisors|소수 거듭제곱의 약수]]의 (5)에 의해, 모든 자연수 $n$은 $0$ 이상인 정수 $r$과 홀수인 자연수 $q$로 $n = 2^r q$ 꼴로 정확히 한 가지로 쓸 수 있다. $q = 1$인 수, 곧 $\{2^k : k \ge 0\}$의 원소를 **$2$의 거듭제곱**이라 한다. $1 = 2^0$도 여기에 든다.

**샤르콥스키 순서.** $m = 2^r p$, $n = 2^s q$($p$, $q$는 홀수인 자연수)라 하자. 다음 셋 가운데 하나가 성립할 때 $m$이 $n$보다 **샤르콥스키 순서로 앞선다**고 하고 $m \prec_{\mathrm S} n$으로 쓴다.

- (가) $p \ge 3$, $q \ge 3$이고, $r < s$이거나 $r = s$이고 $p < q$이다.
- (나) $p \ge 3$이고 $q = 1$이다.
- (다) $p = q = 1$이고 $r > s$이다.

앞선 것부터 늘어놓으면 다음과 같다.
$$
\begin{gathered}
3,\ 5,\ 7,\ 9,\ \dots, \\
2 \cdot 3,\ 2 \cdot 5,\ 2 \cdot 7,\ \dots, \\
2^2 \cdot 3,\ 2^2 \cdot 5,\ 2^2 \cdot 7,\ \dots, \\
\dots, \\
\dots,\ 2^3,\ 2^2,\ 2,\ 1
\end{gathered}
$$

다음이 성립한다. $k$, $m$, $n$은 자연수이다.

1. (빠짐없는 비교) $m \prec_{\mathrm S} m$은 성립하지 않는다. $k \prec_{\mathrm S} m$이고 $m \prec_{\mathrm S} n$이면 $k \prec_{\mathrm S} n$이다. $m \ne n$이면 $m \prec_{\mathrm S} n$과 $n \prec_{\mathrm S} m$ 가운데 정확히 하나가 성립한다.
2. (양 끝) $n \ne 3$이면 $3 \prec_{\mathrm S} n$이고, $n \ne 1$이면 $n \prec_{\mathrm S} 1$이다.
3. (두 배) $m \prec_{\mathrm S} n$인 것은 정확히 $2m \prec_{\mathrm S} 2n$일 때이다.
4. ($2$의 거듭제곱) $2$의 거듭제곱이 아닌 수는 모든 $2$의 거듭제곱보다 앞선다. $2$의 거듭제곱보다 뒤에 있는 수는 모두 $2$의 거듭제곱이다. $j \ge 0$이면 $2^{j+1} \prec_{\mathrm S} 2^j$이고, 따라서 $2$의 거듭제곱 가운데 가장 앞선 것은 없다.
5. (뒤따르는 수를 모두 품는 집합) $A$가 $\mathbb{N}$의 공집합이 아닌 부분집합이고, $m \in A$이고 $m \prec_{\mathrm S} n$이면 언제나 $n \in A$라 하자. 그러면 다음 둘 가운데 정확히 하나가 성립한다.
   - (i) 자연수 $n$이 있어 $A = \{n\} \cup \{k \in \mathbb{N} : n \prec_{\mathrm S} k\}$이다. 이 $n$은 하나뿐이다.
   - (ii) $A = \{2^k : k \in \mathbb{Z},\ k \ge 0\}$이다.
:::

:::english
Every natural number is uniquely $2^r q$ with $r \ge 0$ and $q$ odd. For $m = 2^r p$, $n = 2^s q$ we write $m \prec_{\mathrm S} n$ ("$m$ precedes $n$ in the **Sharkovsky order**") if (a) $p, q \ge 3$ and either $r < s$, or $r = s$ and $p < q$; or (b) $p \ge 3$ and $q = 1$; or (c) $p = q = 1$ and $r > s$. Thus the order lists $3, 5, 7, \dots$, then $2 \cdot 3, 2 \cdot 5, \dots$, then $2^2 \cdot 3, 2^2 \cdot 5, \dots$, and finally $\dots, 2^3, 2^2, 2, 1$. (1) It is irreflexive and transitive, and any two distinct numbers are comparable in exactly one way. (2) $3$ precedes every other number and every other number precedes $1$. (3) $m \prec_{\mathrm S} n$ if and only if $2m \prec_{\mathrm S} 2n$. (4) Numbers that are not powers of $2$ precede all powers of $2$, only powers of $2$ come after a power of $2$, and there is no first power of $2$. (5) If $\emptyset \ne A \subseteq \mathbb{N}$ contains with $m$ every $n$ such that $m \prec_{\mathrm S} n$, then either $A = \{n\} \cup \{k : n \prec_{\mathrm S} k\}$ for a unique $n$, or $A = \{2^k : k \ge 0\}$, and not both.
:::

## 직관

이 순서는 크기를 재는 순서가 아닙니다. "이 주기가 있으면 저 주기도 있다"는 관계를 한 줄로 늘어놓기 위해 만든 것이고, 앞에 있는 수일수록 더 많은 주기를 끌고 옵니다. 그 뜻은 [[sharkovsky-theorem|샤르콥스키 정리]]에서 드러나고, 여기서는 순서만 따로 살핍니다.

자연수를 홀수 부분이 $1$보다 큰 것과 $2$의 거듭제곱 두 무리로 나누어 보세요. 첫째 무리는 $2$로 몇 번 나누어지는지에 따라 줄을 나누고, 줄마다 작은 홀수부터 놓습니다. 줄은 끝이 없는데도 다음 줄은 그 줄이 "다 끝난 뒤"에 옵니다. $7$ 뒤에 $9$, $11$이 끝없이 이어지고 그 모두의 뒤에 $6$이 옵니다. 둘째 무리는 거꾸로 큰 것부터 놓습니다. 그래서 $1$로 끝나지만 시작은 없습니다. $8$ 앞에 $16$, $16$ 앞에 $32$가 있습니다.

(5)가 두 갈래인 까닭도 여기 있습니다. 뒤따르는 수를 모두 품는 집합은 줄의 어느 자리에서 자른 뒷부분입니다. 대개는 자른 자리에 첫 수가 있습니다. 딱 하나 예외가 첫째 무리와 둘째 무리 사이를 자른 경우입니다. 뒷부분은 $2$의 거듭제곱 전체이고, 여기에는 첫 수가 없습니다.

문헌마다 부등호의 방향이 다릅니다. $3$을 가장 큰 쪽으로 보아 $3 \succ 5 \succ 7$로 쓰는 책도 많습니다. 이 사이트는 "앞선다"로 읽고 $3 \prec_{\mathrm S} 5$로 씁니다.

## 성질의 증명

:::proof
수를 $n = 2^s q$ 꼴로 쓸 때 $q \ge 3$인 수 전체를 $A_1$, $2$의 거듭제곱 전체를 $A_2$라 하자. 모든 자연수는 $A_1$과 $A_2$ 가운데 정확히 하나에 속한다. 정의에 의해 $m \prec_{\mathrm S} n$은 두 수가 모두 $A_1$에 속할 때는 (가), $m \in A_1$, $n \in A_2$일 때는 언제나, 두 수가 모두 $A_2$에 속할 때는 (다)로 정해지고, $m \in A_2$, $n \in A_1$일 때는 성립하지 않는다.

**1의 증명.** $r < r$과 $p < p$는 성립하지 않으므로 $m \prec_{\mathrm S} m$은 성립하지 않는다.

$m \ne n$이라 하자. 한 수가 $A_1$에, 다른 수가 $A_2$에 속하면 $A_1$에 속하는 쪽이 앞서고 거꾸로는 성립하지 않는다. $m = 2^r p$와 $n = 2^s q$가 모두 $A_1$에 속하면, $r \ne s$일 때는 지수가 작은 쪽만 앞선다. $r = s$이면 $m \ne n$이므로 $p \ne q$이고 홀수가 작은 쪽만 앞선다. 모두 $A_2$에 속하면 $r \ne s$이고 지수가 큰 쪽만 앞선다. 어느 경우에도 정확히 하나가 성립한다.

$k \prec_{\mathrm S} m$, $m \prec_{\mathrm S} n$이라 하자. $n \in A_1$이면 $m \in A_1$이고 $k \in A_1$이다. $k = 2^t u$, $m = 2^r p$, $n = 2^s q$라 하면 $t \le r \le s$이고, $t < s$이면 (가)가 성립한다. $t = s$이면 $t = r = s$이므로 $u < p < q$이고 역시 (가)가 성립한다. $n \in A_2$이고 $k \in A_1$이면 (나)가 성립한다. $n \in A_2$이고 $k \in A_2$이면 $m \in A_2$이고, 지수가 $t > r > s$이므로 (다)가 성립한다.

**2의 증명.** $3 = 2^0 \cdot 3$이다. $n = 2^s q \ne 3$이라 하자. $q = 1$이면 (나)에 의해, $q \ge 3$이고 $s \ge 1$이면 (가)에 의해, $q \ge 3$이고 $s = 0$이면 $q = n > 3$이므로 (가)에 의해 $3 \prec_{\mathrm S} n$이다. $1 = 2^0$이고 $n \ne 1$이면, $q \ge 3$일 때는 (나)에 의해, $q = 1$일 때는 $s > 0$이므로 (다)에 의해 $n \prec_{\mathrm S} 1$이다.

**3의 증명.** $m = 2^r p$, $n = 2^s q$이면 $2m = 2^{r+1}p$, $2n = 2^{s+1}q$이다. 홀수 부분이 그대로이고, $r < s$, $r = s$, $r > s$는 각각 $r + 1 < s + 1$, $r + 1 = s + 1$, $r + 1 > s + 1$과 같은 조건이다.

**4의 증명.** 첫 문장은 (나)이다. $m \in A_2$이고 $m \prec_{\mathrm S} n$이면 $n \in A_2$이다. $2^{j+1} \prec_{\mathrm S} 2^j$은 (다)이다. $2^j$가 $2$의 거듭제곱 가운데 가장 앞선 것이라면 $2^j \prec_{\mathrm S} 2^{j+1}$이어야 하는데 (1)에 어긋난다.

**5의 증명.** *($A \cap A_1 \ne \emptyset$인 경우.)* $A \cap A_1$에 속하는 수의 지수 $r$ 전체의 집합은 공집합이 아니고 아래로 유계이므로 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소 $r_0$이 있다. $2^{r_0}p \in A$인 $3$ 이상의 홀수 $p$ 가운데 가장 작은 것을 $p_0$이라 하고 $n = 2^{r_0}p_0$으로 둔다. $k \in A$이고 $k \ne n$이라 하자. $k \in A_2$이면 $n \prec_{\mathrm S} k$이다. $k = 2^s q \in A_1$이면 $r_0 \le s$이고, $r_0 = s$이면 $p_0 \le q$, $q \ne p_0$이므로 $p_0 < q$이다. 따라서 $n \prec_{\mathrm S} k$이다. 거꾸로 $n \in A$이므로 $n \prec_{\mathrm S} k$인 모든 $k$가 $A$에 속한다. 곧 (i)의 등식이 성립한다.

*($A \subseteq A_2$인 경우.)* $B = \{j \ge 0 : 2^j \in A\}$는 공집합이 아니고, $j \in B$이고 $0 \le i < j$이면 $2^j \prec_{\mathrm S} 2^i$이므로 $i \in B$이다. $B$가 위로 유계이면 정렬 원리의 (4)에 의해 최대 원소 $j_0$이 있고 $B = \{0, 1, \dots, j_0\}$이다. $n = 2^{j_0}$으로 두면 (4)에 의해 $n$보다 뒤에 있는 수는 $i < j_0$인 $2^i$들이므로 (i)의 등식이 성립한다. $B$가 위로 유계가 아니면, $0$ 이상인 모든 정수 $i$에 대하여 $i < j$인 $j \in B$가 있으므로 $i \in B$이고, (ii)가 성립한다.

*(하나만 성립하고 $n$이 하나뿐인 것.)* (i)의 등식이 성립하면 $n$은 $A$에 속하고 $A$의 다른 모든 원소보다 앞선다. (1)에 의해 그런 원소는 하나뿐이다. (ii)의 집합에는 (4)에 의해 그런 원소가 없으므로 (i)과 (ii)는 함께 성립하지 않는다.
:::

## 예시와 반례

:::example[12 까지의 자연수]
$12$ 이하의 자연수를 앞선 것부터 늘어놓으면
$$
3,\ 5,\ 7,\ 9,\ 11,\ 6,\ 10,\ 12,\ 8,\ 4,\ 2,\ 1
$$
입니다. $6 = 2 \cdot 3$과 $10 = 2 \cdot 5$는 지수가 $1$이고 $12 = 2^2 \cdot 3$은 지수가 $2$이므로 $6$, $10$, $12$의 차례입니다. $8$, $4$, $2$, $1$은 $2$의 거듭제곱이라 큰 것부터 놓입니다.
:::

:::example[6 보다 뒤에 있는 수]
$6 = 2 \cdot 3$보다 앞선 수는 $3$ 이상의 홀수뿐입니다. 짝수는 모두 $6$이거나 $6$의 뒤에 있고, 홀수 가운데는 $1$만 뒤에 있습니다. 그러므로 $\{6\} \cup \{k : 6 \prec_{\mathrm S} k\}$는 짝수인 자연수 전체에 $1$을 더한 집합입니다.
:::

:::counterexample[크기순으로 읽은 순서]
$3 \prec_{\mathrm S} 5$이고 $3 < 5$이지만, 크기와 같은 방향인 것은 한 줄 안에서만입니다. $7 \prec_{\mathrm S} 6$이고 $4 \prec_{\mathrm S} 2$이며 $100 \prec_{\mathrm S} 64$입니다. $100 = 2^2 \cdot 25$는 $2$의 거듭제곱이 아니기 때문입니다.
:::

:::counterexample[첫 수가 없는 뒷부분]
$2$의 거듭제곱 전체의 집합은 뒤따르는 수를 모두 품지만 가장 앞선 원소가 없습니다. 자연수의 크기순에서는 공집합이 아닌 모든 집합에 가장 작은 원소가 있으므로, 이 점에서 두 순서는 다릅니다. 어떤 자연수 하나를 말해서 이 집합을 "여기서부터 뒤"로 적을 수는 없습니다.
:::

## 확인 질문

:::check[세 수 늘어놓기]
$96$, $40$, $2^{10}$을 앞선 것부터 늘어놓아 보세요.

---

$96 = 2^5 \cdot 3$, $40 = 2^3 \cdot 5$, $2^{10} = 2^{10} \cdot 1$입니다. $96$과 $40$은 홀수 부분이 $3$ 이상이고 지수가 작은 $40$이 앞섭니다. $2^{10}$은 $2$의 거듭제곱이므로 맨 뒤입니다. 차례는 $40$, $96$, $2^{10}$입니다.
:::

:::check[세 배]
$m \prec_{\mathrm S} n$이면 $3m \prec_{\mathrm S} 3n$일까요?

---

아닙니다. $4 \prec_{\mathrm S} 2$이지만 $12 = 2^2 \cdot 3$과 $6 = 2 \cdot 3$에서는 지수가 작은 $6$이 앞서므로 $6 \prec_{\mathrm S} 12$입니다. $3$을 곱하면 $2$의 거듭제곱이 다른 무리로 옮겨 가고, 두 무리에서 지수를 견주는 방향이 반대입니다.
:::
