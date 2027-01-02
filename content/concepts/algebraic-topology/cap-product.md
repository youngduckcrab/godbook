---
title: 캡곱
title_en: The Cap Product
aliases: [캡곱, 상대 캡곱, 사영 공식, cap product, relative cap product, projection formula]
kind: definition
field: algebraic-topology
msc: ["55N45"]
level: grad
summary: 코사슬로 단체의 뒤 면을 재고 남은 앞 면에 그 값을 곱해 차수가 낮은 사슬을 얻는 것을 캡곱이라 한다. 경계와의 관계를 부호까지 계산해 코호몰로지류와 호몰로지류의 곱으로 내리고, 컵곱과의 결합법칙, 평가와의 수반 관계, 사영 공식, 쌍과 닫힌집합의 근방에서의 꼴, 연결 준동형과의 관계를 증명한다.
requires: [module, singular-cohomology, cup-product, relative-cup-product, exact-sequences-in-singular-cohomology, singular-simplex-and-chain-complex, singular-homology, relative-singular-homology, excision-theorem, bilinear-map-of-modules, free-module-on-a-set]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "31 A plethora of products, Lemma 31.4, p. 92; 32 Cap product and Čech cohomology, Proposition 32.1, p. 93, 상대 캡곱 pp. 94–95, Lemma 32.3, p. 95"
    checked: original
    note: "출처는 단체의 앞 면에 코사슬을 먹이고 뒤 면을 남긴다. 이 항목은 뒤 면에 먹이고 앞 면을 남긴다. 그래야 컵곱을 앞 면의 값과 뒤 면의 값의 순서로 곱할 때 (f ⌣ g) ⌢ c = f ⌢ (g ⌢ c) 가 사슬에서 성립한다. 출처의 식에서는 사슬에서 두 인자의 순서가 바뀐다. 출처의 Proposition 32.1 은 (3), (4), (6)의 공간 하나에 대한 꼴이고, (2)는 92쪽에서 사슬 사상이라는 말로만 설명하여 경계 공식을 식으로 적지 않는다. Lemma 32.3 은 사영 공식을 쓰라는 귀띔만 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$, $q$, $n$은 정수이며 $X$, $Y$는 위상공간이고 $A \subseteq X$이다. 특이 사슬과 $\partial$, $f_\sharp$은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것, $H_n(X; R)$와 첨가 사상 $\varepsilon$은 [[singular-homology|특이 호몰로지]]의 것, 쌍과 $H_n(X, A; R)$, 상대 순환의 류, 연결 준동형 $\delta_n$은 [[relative-singular-homology|상대 특이 호몰로지]]의 것이다. 코사슬, $d^p$, $H^p(X, A; R)$, 제한 $a|_A$, 평가 $\langle a, \xi \rangle$는 [[singular-cohomology|특이 코호몰로지]]의 것이고 계수는 늘 $R$이다. 앞 면 $\sigma_{\le k}$와 뒤 면 $\sigma_{\ge k}$, 컵곱 $\smile$과 $1$은 [[cup-product|컵곱과 코호몰로지 환]]의 것이고, 쌍에서의 컵곱은 [[relative-cup-product|상대 컵곱]]의 것, 연결 준동형 $\delta^p$는 [[exact-sequences-in-singular-cohomology|코호몰로지의 완전열과 절제]]의 것이다.

**캡곱.** $f \in C^p(X; R)$라 하자. $0 \le p \le n$이고 $\sigma \in \operatorname{Sing}_n(X)$이면
$$
f \frown \sigma = f(\sigma_{\ge n-p})\,\sigma_{\le n-p}
$$
인 $R$-준동형
$$
\begin{aligned}
&C_n(X; R) \to C_{n-p}(X; R), \\
&c \text{의 값은 } f \frown c
\end{aligned}
$$
를 둔다. $\sigma_{\ge n-p}$는 $\sigma$의 뒤 $p$-면이고 $\sigma_{\le n-p}$는 앞 $(n-p)$-면이다. $p < 0$이거나 $n < p$이면 $f \frown c = 0$으로 둔다. $f \frown c$를 $f$와 $c$의 **캡곱**(cap product)이라 한다. 다변수 해석의 강의에서는 같은 기호 $\frown$가 순서쌍을 잇는 것을 나타내지만, 이 강의에서는 캡곱만 나타낸다.

다음이 성립한다. 아래에서 $f$의 차수는 $p$이고 $c \in C_n(X; R)$이다.

1. (경계 공식)
   $$
   \begin{aligned}
   &\partial(f \frown c) \\
   &\quad = f \frown \partial c \\
   &\qquad + (-1)^{n-p}\,(d^pf) \frown c
   \end{aligned}
   $$
   이다.
2. (류의 캡곱) $f$가 코사이클이고 $c$가 순환이면 $f \frown c$는 순환이고, $[f] \frown [c] = [f \frown c]$는 잘 정해진 쌍선형사상 $H^p(X; R) \times H_n(X; R) \to H_{n-p}(X; R)$이다.
3. (컵곱, 평가와의 관계) $g \in C^q(X; R)$이면 사슬에서 이미
   $$
   \begin{aligned}
   &1_X \frown c = c, \\
   &(f \smile g) \frown c = f \frown (g \frown c)
   \end{aligned}
   $$
   이고, $n = p + q$이면 $\langle f \smile g, c \rangle = \langle f, g \frown c \rangle$이다. 따라서 $a \in H^p(X; R)$, $b \in H^q(X; R)$, $\xi \in H_n(X; R)$에서도 같은 등식이 성립한다.
4. (사영 공식) $\varphi : X \to Y$가 연속이고 $f \in C^p(Y; R)$이면 $\varphi_\sharp(\varphi^\sharp f \frown c) = f \frown \varphi_\sharp(c)$이다. 따라서 $a \in H^p(Y; R)$, $\xi \in H_n(X; R)$이면
   $$
   \varphi_*(\varphi^*a \frown \xi) = a \frown \varphi_*\xi
   $$
   이다.
5. (쌍에서의 캡곱) $[f] \frown [c] = [f \frown c]$는 잘 정해진 두 쌍선형사상
   $$
   \begin{aligned}
   &H^p(X; R) \times H_n(X, A; R) \\
   &\quad \to H_{n-p}(X, A; R), \\
   &H^p(X, A; R) \times H_n(X, A; R) \\
   &\quad \to H_{n-p}(X; R)
   \end{aligned}
   $$
   를 준다. $a$가 $H^p(X, A; R)$의 원소이고 그 $H^p(X; R)$에서의 상이 $a_0$이면, 둘째 캡곱 $a \frown \xi$의 $H_{n-p}(X, A; R)$에서의 상은 첫째 캡곱 $a_0 \frown \xi$이다.
   - (i) $a$와 $b$가 모두 $H^*(X; R)$의 원소이거나, 하나는 $H^*(X; R)$의, 다른 하나는 $H^*(X, A; R)$의 원소이고 $\xi \in H_n(X, A; R)$이면 $(a \smile b) \frown \xi = a \frown (b \frown \xi)$이다. $a$의 차수가 $p$, $b$의 차수가 $q$이고 $n = p + q$이며 둘 가운데 정확히 하나가 $H^*(X, A; R)$의 원소이면 $\langle a \smile b, \xi \rangle = \langle a, b \frown \xi \rangle$이다.
   - (ii) $\varphi : (X, A) \to (Y, B)$가 쌍의 사상이면 $a$가 $H^p(Y; R)$의 원소이든 $H^p(Y, B; R)$의 원소이든 $\xi \in H_n(X, A; R)$에서 $\varphi_*(\varphi^*a \frown \xi) = a \frown \varphi_*\xi$이다.
6. (첨가 사상과 평가) $c \in C_n(X; R)$이고 $p = n$이면 $\varepsilon(f \frown c) = f(c)$이다. 따라서 $\varepsilon$이 유도하는 $H_0(X; R) \to R$는 $a \in H^n(X; R)$, $\xi \in H_n(X; R)$의 $a \frown \xi$도, $a \in H^n(X, A; R)$, $\xi \in H_n(X, A; R)$의 $a \frown \xi$도 $\langle a, \xi \rangle$로 보낸다.
7. (연결 준동형) $\xi \in H_n(X, A; R)$이고 $i : A \to X$가 포함함수라 하자.
   - (i) $a \in H^p(X; R)$이면 $H_{n-p-1}(A; R)$에서 $\delta_{n-p}(a \frown \xi) = a|_A \frown \delta_n\xi$이다.
   - (ii) $a \in H^p(A; R)$이면 $H_{n-p-1}(X; R)$에서
     $$
     \begin{aligned}
     &i_*(a \frown \delta_n\xi) \\
     &\quad = (-1)^{n-p+1}\,(\delta^pa) \frown \xi
     \end{aligned}
     $$
     이다.
8. (닫힌집합의 근방) $K$가 $X$의 닫힌집합, $U$가 $K \subseteq U$인 열린집합이고 $k_U : (U, U - K) \to (X, X - K)$가 포함함수라 하자. $(k_U)_*$는 [[excision-theorem|절제 정리]]의 (4)에 의해 동형사상이므로, $a \in H^p(U; R)$, $\xi \in H_n(X, X - K; R)$에 대하여
   $$
   \begin{aligned}
   &a \frown \xi = (k_U)_*\bigl(a \frown (k_U)_*^{-1}\xi\bigr) \\
   &\quad \in H_{n-p}(X, X - K; R)
   \end{aligned}
   $$
   로 정한다. 이것은 쌍선형이고, $a = [f]$이고 $\partial c \in C_{n-1}(U - K; R)$인 $c \in C_n(U; R)$가 $\xi$를 나타내면 $a \frown \xi = [f \frown c]$이다.
   - (i) $U = X$이면 이것은 (5)의 첫째 캡곱이다. $b \in H^p(X; R)$이면 $b|_U \frown \xi = b \frown \xi$이다.
   - (ii) $V$가 $K \subseteq V \subseteq U$인 열린집합이면 $a|_V \frown \xi = a \frown \xi$이다.
   - (iii) $L \subseteq K$가 닫힌집합이면 $H_*(X, X - K; R) \to H_*(X, X - L; R)$는 $a \frown \xi$를, $\xi$의 상을 $\xi'$이라 할 때 $a \frown \xi'$으로 보낸다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$, $q$, $n$ integers, $X$, $Y$ topological spaces and $A \subseteq X$. Coefficients are in $R$.

**The cap product.** For $f \in C^p(X; R)$, $0 \le p \le n$ and $\sigma \in \operatorname{Sing}_n(X)$ put $f \frown \sigma = f(\sigma_{\ge n-p})\,\sigma_{\le n-p}$, the value on the back $p$-face times the front $(n-p)$-face, and extend linearly to a homomorphism sending $c \in C_n(X; R)$ to $f \frown c \in C_{n-p}(X; R)$, the **cap product** of $f$ and $c$. It is $0$ if $p < 0$ or $n < p$.

The following hold, with $f$ of degree $p$ and $c \in C_n(X; R)$.

1. (Boundary formula) $\partial(f \frown c) = f \frown \partial c + (-1)^{n-p}\,(d^pf) \frown c$.
2. (Classes) $[f] \frown [c] = [f \frown c]$ is a well defined bilinear map $H^p(X; R) \times H_n(X; R) \to H_{n-p}(X; R)$.
3. (Cup product and evaluation) On chains, $1_X \frown c = c$, $(f \smile g) \frown c = f \frown (g \frown c)$, and $\langle f \smile g, c \rangle = \langle f, g \frown c \rangle$ if $n = p + q$. The same holds for classes.
4. (Projection formula) For continuous $\varphi : X \to Y$, $\varphi_\sharp(\varphi^\sharp f \frown c) = f \frown \varphi_\sharp(c)$ and $\varphi_*(\varphi^*a \frown \xi) = a \frown \varphi_*\xi$.
5. (Pairs) $[f] \frown [c] = [f \frown c]$ gives well defined bilinear maps $H^p(X; R) \times H_n(X, A; R) \to H_{n-p}(X, A; R)$ and $H^p(X, A; R) \times H_n(X, A; R) \to H_{n-p}(X; R)$. The image of the second in $H_{n-p}(X, A; R)$ is the first applied to the image of $a$ in $H^p(X; R)$.
   - (i) $(a \smile b) \frown \xi = a \frown (b \frown \xi)$ for $\xi \in H_n(X, A; R)$ if at least one of $a$, $b$ is in $H^*(X; R)$ and the other is in $H^*(X; R)$ or $H^*(X, A; R)$. If $a$ has degree $p$, $b$ has degree $q$, $n = p + q$ and exactly one of them is in $H^*(X, A; R)$, then $\langle a \smile b, \xi \rangle = \langle a, b \frown \xi \rangle$.
   - (ii) $\varphi_*(\varphi^*a \frown \xi) = a \frown \varphi_*\xi$ for a map of pairs $\varphi : (X, A) \to (Y, B)$ and $a$ in $H^p(Y; R)$ or $H^p(Y, B; R)$.
6. (Augmentation and evaluation) If $p = n$, then $\varepsilon(f \frown c) = f(c)$. So the map $H_0(X; R) \to R$ induced by $\varepsilon$ sends $a \frown \xi$ to $\langle a, \xi \rangle$, both for $X$ and for $a \in H^n(X, A; R)$, $\xi \in H_n(X, A; R)$.
7. (Connecting homomorphisms) Let $\xi \in H_n(X, A; R)$ and let $i : A \to X$ be the inclusion.
   - (i) $\delta_{n-p}(a \frown \xi) = a|_A \frown \delta_n\xi$ for $a \in H^p(X; R)$.
   - (ii) $i_*(a \frown \delta_n\xi) = (-1)^{n-p+1}\,(\delta^pa) \frown \xi$ for $a \in H^p(A; R)$.
8. (Neighbourhoods of a closed set) Let $K$ be closed, $U$ open, $K \subseteq U$, and $k_U : (U, U - K) \to (X, X - K)$ the inclusion, which induces isomorphisms by excision. For $a \in H^p(U; R)$ and $\xi \in H_n(X, X - K; R)$ put $a \frown \xi = (k_U)_*(a \frown (k_U)_*^{-1}\xi) \in H_{n-p}(X, X - K; R)$. This is bilinear, and equals $[f \frown c]$ if $a = [f]$ and $\xi$ is represented by $c \in C_n(U; R)$ with $\partial c \in C_{n-1}(U - K; R)$.
   - (i) For $U = X$ this is the first product in (5), and $b|_U \frown \xi = b \frown \xi$ for $b \in H^p(X; R)$.
   - (ii) $a|_V \frown \xi = a \frown \xi$ for open $V$ with $K \subseteq V \subseteq U$.
   - (iii) For closed $L \subseteq K$ the map $H_*(X, X - K; R) \to H_*(X, X - L; R)$ sends $a \frown \xi$ to $a \frown \xi'$, where $\xi'$ is the image of $\xi$.
:::

## 직관

$n$차원 도형을 $p$차원 자로 재면 $n - p$차원이 남습니다. 단체의 뒤쪽 $p$차원을 자 $f$로 재어 수를 얻고, 재지 않은 앞쪽을 그 수만큼 세어 줍니다. $p = n$이면 모두 재어 수만 남고, $p = 0$이면 도형은 그대로이고 끝 꼭짓점에서의 값만큼 무게가 붙습니다.

순환 하나를 고정하면 캡곱은 $p$차 코호몰로지를 $n - p$차 호몰로지로 보내는 사상입니다. 차수가 거꾸로 가는 두 이론을 잇는 다리입니다.

뒤쪽을 재는 까닭은 결합법칙에 있습니다. $f \smile g$는 $f$로 앞을, $g$로 뒤를 잽니다. 단체의 맨 뒤를 $g$로 재고 남은 것의 뒤를 $f$로 재면 앞에서부터 남은 도형, $f$의 자리, $g$의 자리가 차례로 놓여 $f \smile g$로 한꺼번에 잰 것과 같습니다.

경계 공식의 부호 $(-1)^{n-p}$는 $f$가 재기 시작하는 꼭짓점이 단체의 $n - p$번째 꼭짓점이어서 생깁니다. 코사이클과 순환에서는 이 항이 사라지므로 류의 계산에는 부호가 보이지 않다가, 코사이클이 아닌 코사슬을 넓혀 쓰는 연결 준동형에서 다시 나타납니다.

## 성질의 증명

:::proof
컵곱과 코호몰로지 환의 증명에서처럼 $\sigma \circ [v_{i_0}, \dots, v_{i_k}]$를 $\sigma[i_0, \dots, i_k]$로 쓴다. $m = n - p$로 두면 $f \frown \sigma = f(\sigma[m, \dots, n])\,\sigma[0, \dots, m]$이다.

**(1).** 두 쪽이 $c$에 대하여 $R$-준동형이므로 $c = \sigma$가 단체일 때 보이면 된다. $p < 0$이면 $f = 0$이므로 모두 $0$이다. $p \ge 0$이라 하자.

*$m < 0$일 때.* $f$의 차수도 $d^pf$의 차수도 $n$보다 크므로 모든 항이 $0$이다.

*$m = 0$일 때.* $f \frown \sigma$는 $0$-사슬이므로 왼쪽은 $0$이다. $\partial\sigma$의 차수 $n - 1$은 $p$보다 작고 $d^pf$의 차수 $p + 1$은 $n$보다 크므로 오른쪽의 두 항도 $0$이다.

*$m \ge 1$일 때.* $\partial\sigma = \sum_{i=0}^{n}(-1)^i\sigma[0, \dots, \widehat{i}, \dots, n]$이고, 이 단체들의 차원은 $n - 1$이므로 앞 $(m-1)$-면과 뒤 $p$-면으로 나뉜다. $i \le m - 1$이면 앞 면은 $\sigma[0, \dots, \widehat{i}, \dots, m]$, 뒤 면은 $\sigma[m, \dots, n]$이다. $i \ge m$이면 앞 면은 $\sigma[0, \dots, m-1]$, 뒤 면은 $\sigma[m-1, \dots, \widehat{i}, \dots, n]$이다. 그러므로
$$
\begin{aligned}
&f \frown \partial\sigma \\
&= \sum_{i=0}^{m-1}(-1)^i f(\sigma[m, \dots, n]) \\
&\qquad \cdot \sigma[0, \dots, \widehat{i}, \dots, m] \\
&\quad + \sum_{i=m}^{n}(-1)^i \\
&\qquad f(\sigma[m-1, \dots, \widehat{i}, \dots, n]) \\
&\qquad \cdot \sigma[0, \dots, m-1]
\end{aligned}
$$
이다. 한편 $\sigma[m-1, \dots, n]$에서 $v_i$는 $i - m + 1$번째 꼭짓점이므로
$$
\begin{aligned}
&(-1)^m(d^pf) \frown \sigma \\
&= -\sum_{i=m-1}^{n}(-1)^i \\
&\qquad f(\sigma[m-1, \dots, \widehat{i}, \dots, n]) \\
&\qquad \cdot \sigma[0, \dots, m-1]
\end{aligned}
$$
이다. 둘을 더하면 $i \ge m$인 항은 지워지고, 첫째 합과 $i = m - 1$인 항
$$
(-1)^m f(\sigma[m, \dots, n])\,\sigma[0, \dots, m-1]
$$
이 남는다. 이것은 $f(\sigma[m, \dots, n])\,\partial(\sigma[0, \dots, m]) = \partial(f \frown \sigma)$이다.

**(2).** 이것은 (5)에서 $A = \emptyset$인 경우이다.

**(3).** 음수인 차수가 있으면 모두 $0$이다. $n < p + q$이면 첫째 등식을 뺀 두 쪽은 $0$이다($g \frown c$의 차수는 $n - q < p$이다). $1_X \frown \sigma = \sigma[0, \dots, n] = \sigma$이다. $m = n - p - q \ge 0$이면 $(f \smile g) \frown \sigma$는
$$
\begin{aligned}
&f(\sigma[m, \dots, m+p]) \\
&\quad \cdot g(\sigma[m+p, \dots, n]) \\
&\quad \cdot \sigma[0, \dots, m]
\end{aligned}
$$
이다. $g \frown \sigma = g(\sigma[m+p, \dots, n])\,\sigma[0, \dots, m+p]$이고 $\sigma[0, \dots, m+p]$의 뒤 $p$-면은 $\sigma[m, \dots, m+p]$이므로 $f \frown (g \frown \sigma)$도 이것이다. $n = p + q$이면 $f(g \frown \sigma) = g(\sigma[p, \dots, n])\,f(\sigma[0, \dots, p]) = (f \smile g)(\sigma)$이다.

**(4).** $(\varphi \circ \sigma)_{\ge n-p} = \varphi \circ \sigma_{\ge n-p}$이고 앞 면에서도 그러므로, 단체 $\sigma$에서 두 쪽은 모두 $f(\varphi \circ \sigma_{\ge n-p})\,\varphi \circ \sigma_{\le n-p}$이다. 류에서의 등식은 (5)의 (ii)에서 부분공간이 공집합인 경우이다.

**(5).** $\sigma$의 상이 $A$에 들면 앞 면과 뒤 면의 상도 그렇다. 따라서 모든 코사슬 $f$에서 $f \frown C_n(A; R) \subseteq C_{n-p}(A; R)$이고, $f \in C^p(X, A; R)$이면 $f \frown C_n(A; R) = \{0\}$이다.

*첫째.* $f \in Z^p(X; R)$이고 $c$가 상대 순환이면 $\partial(f \frown c) = f \frown \partial c \in C_{n-p-1}(A; R)$이므로 $f \frown c$는 상대 순환이다. $c = \partial e + s$이고 $s \in C_n(A; R)$이면 $f \frown c = \partial(f \frown e) + f \frown s$는 상대 경계이다. $f = d^{p-1}k$이고 $c$가 상대 순환이면 (1)을 $k$에 써서
$$
\begin{aligned}
&f \frown c \\
&= (-1)^{n-p+1}\bigl(\partial(k \frown c) - k \frown \partial c\bigr)
\end{aligned}
$$
이고, $k \frown \partial c \in C_{n-p}(A; R)$이므로 상대 경계이다.

*둘째.* $f \in Z^p(X, A; R)$이고 $c$가 상대 순환이면 $\partial c \in C_{n-1}(A; R)$이므로 $\partial(f \frown c) = f \frown \partial c = 0$이다. $c = \partial e + s$, $s \in C_n(A; R)$이면 $f \frown s = 0$이므로 $f \frown c = \partial(f \frown e)$이다. $f = d^{p-1}k$, $k \in C^{p-1}(X, A; R)$이면 위의 식에서 $k \frown \partial c = 0$이므로 $f \frown c$는 경계이다.

두 사상은 사슬에서 쌍선형인 것에서 나오므로 쌍선형이고, 두 캡곱은 같은 사슬 $f \frown c$의 류이므로 마지막 문장이 나온다.

(i) 코사이클로 나타내면 (3)의 사슬의 등식이다. 하나가 $X$의 류이므로 상대 컵곱의 (1)에 의해 $a \smile b$는 $f \smile g$의 류이다. (ii) $\varphi_\sharp(C_n(A; R)) \subseteq C_n(B; R)$이므로 (4)의 사슬의 등식이 류의 등식을 준다.

**(6).** $p = n$이면 $f \frown \sigma = f(\sigma)\,\sigma_{\le 0}$이고 $\varepsilon(\sigma_{\le 0}) = 1$이다.

**(7).** $a = [f]$이고 $\xi = [c]$라 하자. (i) $\delta_{n-p}[f \frown c] = [\partial(f \frown c)] = [f \frown \partial c]$이고, $\partial c \in C_{n-1}(A; R)$이므로 이것은 $f|_A \frown \partial c$의 류이다.

(ii) $f \in Z^p(A; R)$를 넓힌 코사슬을 $\tilde{f} \in C^p(X; R)$라 하자. $\partial c \in C_{n-1}(A; R)$이므로 $f \frown \partial c$는 $X$의 사슬로서 $\tilde{f} \frown \partial c$이고, (1)에 의해
$$
\begin{aligned}
&\tilde{f} \frown \partial c = \partial(\tilde{f} \frown c) \\
&\quad - (-1)^{n-p}(d^p\tilde{f}) \frown c
\end{aligned}
$$
이다. $d^p\tilde{f} \in Z^{p+1}(X, A; R)$의 류는 $\delta^pa$이다. 류를 취하면 구하는 등식이다.

**(8).** 쌍선형이라는 것은 (5)와 $(k_U)_*$가 동형사상인 것에서 나온다. $c$가 $\xi$를 나타내면 $(k_U)_*^{-1}\xi$는 $(U, U - K)$에서의 $[c]$이므로 둘째 말이 나온다.

(i) $k_X$는 항등함수이다. $b = [g]$이고 $\xi$를 나타내는 $c \in C_n(U; R)$를 잡으면 두 쪽이 모두 $[g \frown c]$이다.

(ii) $(k_V)_*$가 동형사상이므로 $\xi$를 나타내는 $c \in C_n(V; R)$로서 $\partial c \in C_{n-1}(V - K; R)$인 것이 있다. 이 $c$는 $C_n(U; R)$에서도 $\xi$를 나타내고, $a = [f]$이면 두 쪽이 모두 $[f \frown c]$이다.

(iii) $c \in C_n(U; R)$가 $\partial c \in C_{n-1}(U - K; R)$이고 $\xi$를 나타내면, $U - K \subseteq U - L$이므로 같은 $c$가 $\xi'$을 나타낸다. 그러므로 $a \frown \xi'$도 $f \frown c$의 류이다.
:::

## 예시와 반례

:::example[원환면의 순환을 한 방향으로 재기]
[[cup-product|컵곱과 코호몰로지 환]]의 첫 예시에서처럼 $R = \mathbb{R}$, $X = \mathbb{T} \times \mathbb{T}$이고 $\alpha$, $\beta$는 첫째, 둘째 좌표가 돈 양을 재는 코사이클, $c = \tau_1 - \tau_2$는 정사각형을 둘로 나눈 순환이라 합시다. $\tau_1$의 뒤 $1$-면에서는 둘째 좌표만, $\tau_2$의 뒤 $1$-면에서는 첫째 좌표만 $1$만큼 늘므로
$$
\begin{aligned}
&\beta \frown c = (\tau_1)_{\le 1}, \\
&\alpha \frown c = -(\tau_2)_{\le 1}
\end{aligned}
$$
입니다. $(\tau_1)_{\le 1}$은 첫째 좌표로 한 바퀴 도는 경로이고 $(\tau_2)_{\le 1}$은 둘째 좌표로 한 바퀴 도는 경로입니다. 둘째 방향을 재고 나면 첫째 방향의 원이 남습니다. (3)도 확인됩니다. $\langle \alpha, \beta \frown c \rangle = 1 = \langle \alpha \smile \beta, c \rangle$입니다.
:::

:::example[0차 코사이클과의 캡곱]
$a_u \in H^0(X; R)$가 함수 $u : \pi_0(X) \to R$에 대응하면 $a_u \frown$은 각 단체 $\sigma$에 그 단체가 놓인 경로 성분에서의 $u$의 값을 곱합니다. $u$가 한 성분 $P$에서 $1$이고 나머지에서 $0$이면 $a_u \frown \xi$는 $\xi$에서 $P$에 놓인 부분만 남긴 것입니다.
:::

:::counterexample[코사이클이 아니면 류가 정해지지 않는다]
$X = [0, 1]$에서 $c = [0, 1] + [1, 0]$은 $1$-순환입니다. 괄호는 아핀 단체입니다. $f \in C^0(X; \mathbb{Z})$를 $f(1) = 1$, 나머지 점에서 $0$인 코사슬이라 하면 $f \frown [0, 1] = [0, 1]$이고 $f \frown [1, 0] = 0$이므로 $f \frown c = [0, 1]$입니다. 그 경계는 점 $1$에서 점 $0$을 뺀 것이므로 $0$이 아니고, $f \frown c$는 순환이 아닙니다. (1)의 둘째 항 $-(d^0f) \frown c$가 이 경계입니다. 실제로 $(d^0f) \frown [0, 1]$은 점 $0$이고 $(d^0f) \frown [1, 0]$은 점 $1$에 $-1$을 곱한 것입니다.
:::

## 확인 질문

:::check[평가를 캡곱으로 읽기]
$X$가 경로연결이고 $a \in H^n(X; R)$, $\xi \in H_n(X; R)$일 때 $a \frown \xi$와 $\langle a, \xi \rangle$는 어떻게 다릅니까?

---

$a \frown \xi$는 $H_0(X; R)$의 원소이고 $\langle a, \xi \rangle$는 $R$의 원소입니다. (6)에 의해 $\varepsilon$이 유도하는 준동형이 앞의 것을 뒤의 것으로 보내고, $X$가 경로연결이고 공집합이 아니면 이 준동형은 동형사상이므로 같은 정보입니다.
:::

:::check[부분공간의 류와 상대 류의 곱]
$a \in H^p(A; R)$와 $\xi \in H_n(X, A; R)$를 바로 캡곱할 수 있습니까?

---

(5)의 두 꼴에는 들지 않습니다. $a$는 $A$의 사슬에서만 정해지고 $\xi$를 나타내는 사슬은 $A$ 밖으로 나가기 때문입니다. 대신 $a$와 $\delta_n\xi$를 $A$에서 곱하거나 $\delta^pa$와 $\xi$를 곱할 수 있고, (7)의 (ii)가 두 결과를 견줍니다.
:::
